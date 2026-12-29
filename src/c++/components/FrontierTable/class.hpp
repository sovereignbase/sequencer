#pragma once
#include "../../types/type.hpp"
#include "../ContainmentTable/class.hpp"
#include <algorithm>
#include <span>

namespace sequencer {
/** Author membership and equal complete Session frontiers governing whole-Session compaction. */
class FrontierTable {
  struct Session {
    Word id;
    IdentityTable<false, true> claims;
  };
  // Hash membership supplies lookup; admission lists retain stable export order.
  std::vector<Word> authors;
  WordTable membership;
  Word active{};
  Word observed_author{};
  Word observed_key{};
  static constexpr Word retired = 1;
  // The marker's hash preimage exceeds the entire wasm32 Author-list capacity.
  static_assert(IdentityTable<false, true>::prehash(2'083'809'900u) == retired &&
                2'083'809'900u > UINT32_MAX / sizeof(Word));
  std::vector<Session> sessions;
  WordTable session_index;

public:
  /** Includes retired membership so export never readmits a retired Author. */
  bool knows(Word author) const { return membership.get(author) != 0; }
  /** Releases Author membership and retained Session reports. */
  [[gnu::noinline]] ~FrontierTable() = default;
  /** Observes an Author's reported removal frontiers, admitting active Authors.
   * @param a Author ID followed by Session/end pairs; retired Authors are ignored.
   */
  void observe(std::span<const Word> a) {
    if (a.empty())
      return;
    if (!observed_key || observed_author != a[0]) {
      auto member = membership.get(a[0]);
      if (member == retired)
        return;
      if (!member) {
        member = IdentityTable<false, true>::prehash(Word(authors.size()) + 1);
        membership.set({.session = a[0]}, member);
        authors.push_back(a[0]);
        ++active;
      }
      observed_author = a[0];
      observed_key = member;
    }
    for (std::size_t i = 1; i + 1 < a.size(); i += 2) {
      auto index = !sessions.empty() && sessions.back().id == a[i] ? Word(sessions.size())
                                                                   : session_index.get(a[i]);
      if (!index) {
        index = Word(sessions.size()) + 1;
        session_index.set({.session = a[i]}, index);
        sessions.push_back({a[i], {}});
      }
      // Claims record reported frontiers, including a lower later report.
      // Author/session ID overlap also admits a zero report.
      if (a[i + 1] > 0 || session_index.contains(a[0]))
        sessions[index - 1].claims.set({.session = observed_key}, a[i + 1]);
    }
  }
  /** Observes count-prefixed snapshot Acknowledgements in retained order. */
  void observe_snapshot(std::span<const Word> frontiers) {
    for (std::size_t at = 0; at < frontiers.size();) {
      const auto count = frontiers[at++];
      observe(frontiers.subspan(at, count));
      at += count;
    }
  }
  /** Removes consensus membership and ignores future claims from this Author.
   * @param author Author to retire for this table's lifetime; authored history is unaffected.
   */
  void retire(Word author) {
    if (observed_author == author)
      observed_key = 0;
    const auto member = membership.get(author);
    if (member && member != retired)
      --active;
    membership.set({.session = author}, retired);
    if (!active)
      authors.clear();
    for (auto &s : sessions)
      s.claims.erase(member);
  }
  /** Finds whole-Session consensus across complete active membership.
   * @return Sessions with equal reported frontiers from every active Author.
   */
  WordTable compactable() const {
    WordTable result;
    for (const auto &s : sessions) {
      // Agreement requires complete membership coverage, not merely equal present claims.
      if (s.claims.size() != active)
        continue;
      if (s.claims.equal())
        result.set({.session = s.id}, 1);
    }
    return result;
  }
  /** Counts active Authors in the exported membership.
   * @return Active Author count; retired Authors are excluded.
   */
  Word size() const { return active; }
  /** Counts removal Sessions observed in retained history.
   * @return Number of retained removal Sessions.
   */
  Word session_count() const { return Word(sessions.size()); }
  /** Visits active Authors and their Session claims in admission order.
   * @tparam Function Callback accepting an Author ID, Session claims and internal report key.
   * @param function Invoked once for each active Author.
   */
  template <typename Function> void for_each(Function function) const {
    for (const auto author : authors) {
      const auto key = membership.get(author);
      if (key != retired)
        function(author, sessions, key);
    }
  }
};
} // namespace sequencer

Sequencer C++ API
=================

``sequencer::Projection`` maintains Structural Order and resolves its visible
Frames. The native runtime owns anchoring, fragmentation, traversal, Session
clocks, pending Insertions and snapshot compaction.

The synchronous WebAssembly instance is shared by the
`TypeScript API <../index.html>`_. Each Projection retains independent history.
JavaScript owns Footage; native spans refer to its binding tokens and Frame
offsets. Application values never enter WebAssembly memory.

Snapshots preserve original identities and removal history while omitting fully
removed Footage and redundant coordinate representation. Delayed operations
continue to use their original anchors.

Implementation
--------------

* ``class.hpp`` defines Projection state and operations.
* ``algorithms/`` implements editing, replication, reads and snapshot export.
* ``auxiliary/`` implements anchor resolution, fragmentation and traversal.
* ``components/`` contains containment and pending tables, stable-index tuple storage and metadata encoding.
* ``components/Batch/`` collects local operations into one shared coordinate stream.
* ``types/type.hpp`` defines coordinates, Strips, spans and results.
* ``bindings.cpp`` exposes numeric/byte inputs and borrowed output views to TypeScript.

The API reference below is generated from the declarations and documentation
in ``src/c++``. Strip indices, original Frame coordinates and visible Projection
positions are distinct; each parameter documents the coordinate space it uses.
See `How Sequencer works <../documents/INTERNALS.html>`_ for the sequence model.

API reference
-------------

.. doxygenindex::
   :project: sequencer

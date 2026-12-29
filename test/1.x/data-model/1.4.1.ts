// Captured from @sovereignbase/sequencer@1.4.1, commit b02a083393b9884827430ad753ad214962d21129.
// Existing hashes and expectations are immutable throughout 1.x.
import type { Fixture } from '../.shared/fixture.ts'
export const fixtures: Fixture[] = [
  {
    name: 'array-numeric-plain-edits',
    options: { mode: 'array', binary: false },
    initial: {
      file: '1.4.1/array-numeric-plain-edits/initial.sequence.msgpack',
      sha256:
        '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
    },
    gossip: {
      file: '1.4.1/array-numeric-plain-edits/updates.gossip.msgpack',
      sha256:
        '930562575f1806d5505435c194cb403204f7eb1b2d6e3d86fc159b02b777d68d',
    },
    expected: { length: 0, values: [] },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 7,
        expected: {
          length: 8,
          values: [0, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 11,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        stage: 'packed-batch',
        end: 16,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 19,
        expected: {
          length: 10,
          values: [
            31,
            32,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 32,
        expected: {
          length: 11,
          values: [
            31,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 42,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        stage: 'retirement',
        end: 42,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 58,
        expected: { length: 0, values: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-numeric-plain-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'cb9f6381dd1ea6a38169e0b27126adf6e10bc25a175f8821b973ee525d31aaa7',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'd91f86778f7fac2d99f3ed51f2a21c44e766b5efc5ac8b1c8f4e7ee2513d1bb4',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '121994fad3d6f516cab063d0c1a0aea2b65d76ad868fc8b1e5641dc96ecd9a8d',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/extension-array-binary.sequence.msgpack',
        sha256:
          'edfd2acd02f40e3c1917922a3c191dfa609412eae6b7848123849de6c8166446',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '78e4c89d4a0b87685048bde073142ada791911ee498c00298372927e5acceda5',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '974945afaec89c506ae76d9011cfaca3836c04875acc545aef1add225019a4ef',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          'a3e37b547fa7674115a86f50ab35f08a87e8be0237ff9e90788165515924d443',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '236a0b95dac0f364ad82b09d803a999fdd84c46f6e326a0cff8ed54bb132060b',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          'ab43d287c32029826b62ce03fcdf6290a1e3a084693c7d5241352eb8f86d4866',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          'ac63a6b54f93ed7c9ab663447b6a55a73d8e0a20db87bf6b02be28f0471e8374',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '6d52c88b2e87ee5218d967213e06791252c263547c752b7fbc12a0ae04981298',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            31,
            32,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          'ac9b8add419ccce9a1e643daff384ee33063351c36e56b6bddeb33d83f26d840',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            31,
            32,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          'ad533d24d86de39a77d5622355d9e0dde5d1153c6a31c431bb95af34b40ca786',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 11,
          values: [
            31,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          'abf344ab0ad564a20b48cf2296aad90292803188541a79ea79bbc1270813e232',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 11,
          values: [
            31,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '6f564960ddfa85fedc0968e45eae1aca3f0cb7a2233f4d60a2315d503c67bea3',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '6113101e2e06cf0d8159e9de1844d48e43de73d7723b9aba6107d260c3d35635',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          '635f7a6a58c87290ca42506037ff546f7cf50be4347f63ce3d1da88508eb065e',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '92bc708c1bc9395226b8e55e44e16a5599d0089f5a6a282d04477d92b7429705',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '07ab0bfc98f3647d33ffe3a4e73b70e705091af678c61c003d4614ac14a8f922',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-numeric-plain-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          '5f89135d74b197e16144ae8367096620acbb7b695cf04bef52f414f37e9be910',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
    ],
  },
  {
    name: 'array-numeric-plain-missing',
    options: { mode: 'array', binary: false },
    initial: {
      file: '1.4.1/array-numeric-plain-missing/initial.sequence.msgpack',
      sha256:
        '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
    },
    gossip: {
      file: '1.4.1/array-numeric-plain-missing/updates.gossip.msgpack',
      sha256:
        '3b2ed63b84a55bbc557472366c1a58e50741209810363dd7c45e32bf0ef5354f',
    },
    expected: { length: 3, values: [undefined, undefined, undefined] },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'missing-footage',
        end: 1,
        expected: { length: 3, values: [undefined, undefined, undefined] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-numeric-plain-missing/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-numeric-plain-missing/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
    ],
  },
  {
    name: 'array-numeric-plain-large',
    options: { mode: 'array', binary: false },
    initial: {
      file: '1.4.1/array-numeric-plain-large/initial.sequence.msgpack',
      sha256:
        '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
    },
    gossip: {
      file: '1.4.1/array-numeric-plain-large/updates.gossip.msgpack',
      sha256:
        '1add336ffbd281a05a71f68049040edf0616a3927429b7b2755244c6419d4dd7',
    },
    expected: {
      length: 385,
      values: [
        127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115, 114,
        113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100,
        99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82,
        81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64,
        63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46,
        45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28,
        27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10,
        9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
        13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
        31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48,
        49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66,
        67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84,
        85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101,
        102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115,
        116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129,
        130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
        144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157,
        158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171,
        172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185,
        186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199,
        200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213,
        214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227,
        228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241,
        242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255,
        256,
      ],
    },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'large-snapshot',
        end: 129,
        expected: {
          length: 385,
          values: [
            127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115,
            114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102,
            101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86,
            85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69,
            68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52,
            51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35,
            34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18,
            17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1,
            2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
            21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
            38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
            55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
            72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88,
            89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104,
            105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117,
            118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
            131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
            144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156,
            157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169,
            170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182,
            183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195,
            196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208,
            209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221,
            222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234,
            235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247,
            248, 249, 250, 251, 252, 253, 254, 255, 256,
          ],
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-numeric-plain-large/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-numeric-plain-large/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-numeric-plain-large/large-snapshot-array-numeric.sequence.msgpack',
        sha256:
          '69575dac5ff2fd534ab09e0d3d52468cd27f32155150015863b4db4adc953306',
        stage: 'large-snapshot',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 385,
          values: [
            127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115,
            114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102,
            101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86,
            85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69,
            68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52,
            51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35,
            34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18,
            17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1,
            2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
            21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
            38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
            55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
            72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88,
            89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104,
            105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117,
            118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
            131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
            144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156,
            157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169,
            170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182,
            183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195,
            196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208,
            209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221,
            222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234,
            235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247,
            248, 249, 250, 251, 252, 253, 254, 255, 256,
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-plain-large/large-snapshot-array-binary.sequence.msgpack',
        sha256:
          '643ecd585cc994e9711aaf807e4a3d9da45eac8b46bc71a8dac57a6ffc0d594e',
        stage: 'large-snapshot',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 385,
          values: [
            127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115,
            114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102,
            101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86,
            85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69,
            68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52,
            51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35,
            34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18,
            17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1,
            2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
            21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
            38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
            55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
            72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88,
            89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104,
            105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117,
            118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
            131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
            144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156,
            157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169,
            170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182,
            183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195,
            196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208,
            209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221,
            222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234,
            235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247,
            248, 249, 250, 251, 252, 253, 254, 255, 256,
          ],
        },
      },
    ],
  },
  {
    name: 'array-numeric-plain-reverse',
    options: { mode: 'array', binary: false },
    initial: {
      file: '1.4.1/array-numeric-plain-reverse/initial.sequence.msgpack',
      sha256:
        '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
    },
    gossip: {
      file: '1.4.1/array-numeric-plain-reverse/updates.gossip.msgpack',
      sha256:
        'f1fcd464d92a3d960907150eae1495db3d4551e2f8e4e8b510dcc9f97e871169',
    },
    expected: { length: 4, values: [1, 4, 5, 3] },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'reordered-and-duplicated',
        end: 10,
        expected: { length: 4, values: [1, 4, 5, 3] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-numeric-plain-reverse/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-numeric-plain-reverse/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-numeric-plain-reverse/reordered-and-duplicated-array-numeric.sequence.msgpack',
        sha256:
          '6d67e525131783711f0f1258138b6f9712afc8c7bb6d3de5b835478c773a7e68',
        stage: 'reordered-and-duplicated',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: [1, 4, 5, 3] },
      },
      {
        file: '1.4.1/array-numeric-plain-reverse/reordered-and-duplicated-array-binary.sequence.msgpack',
        sha256:
          '40201ec94e3591699b88b89d9c5e32be360f255a78cfdaaed79363fcda60cb4b',
        stage: 'reordered-and-duplicated',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: [1, 4, 5, 3] },
      },
    ],
  },
  {
    name: 'array-numeric-attachments-edits',
    options: {
      mode: 'array',
      binary: false,
      attachments: { enabled: true, inherited: false },
    },
    initial: {
      file: '1.4.1/array-numeric-attachments-edits/initial.sequence.msgpack',
      sha256:
        '10936b3d38f79fdf7cb19d51744e4cf32fa7823aa4dcbbf12302ab19bc54143f',
    },
    gossip: {
      file: '1.4.1/array-numeric-attachments-edits/updates.gossip.msgpack',
      sha256:
        '5d4ce3846798684f520640c6846a82c3fee0ffa9968276917529f698588c4ebd',
    },
    expected: { length: 0, values: [], attachments: [] },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 7,
        expected: {
          length: 8,
          values: [0, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'A'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 11,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 16,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 19,
        expected: {
          length: 10,
          values: [
            31,
            32,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 32,
        expected: {
          length: 11,
          values: [
            31,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 42,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        stage: 'retirement',
        end: 42,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 61,
        expected: { length: 0, values: [], attachments: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-numeric-attachments-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '10936b3d38f79fdf7cb19d51744e4cf32fa7823aa4dcbbf12302ab19bc54143f',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/empty-array-binary.sequence.msgpack',
        sha256:
          '1288cf6bb5eec4c735be4ea6b6ea72e087ae2a35c881f58e029d71aa369b0984',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          '36e5edc358268caa6386295caa3a89e1b5135e03b849b211bf889d1fcfbea9f2',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'c426fde999cdfd7e602e2fe52ceec72686d34b2746c2e5b83ea48bed6aa64d39',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '5c0f06cccc57311b9e3948912280791be209182c95f9e72347b57ac861bedd18',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '3796d57c908570f75b39b812afb64f0340483a8da3332496f56854910218d967',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '6fcb359e7afb306e3e61b0231684ac7a59d37a8cf54c52e7cc079b7b2bf62a2f',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '3338e63efef5f00508c05c7d1039a6c3d301bc269d458ebbc4ddd357ed248e4e',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '8116f7d62699a24621b3477390035ae722fc0e3b5d056b2f234539bb1da532c2',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '34839a48535162bbcb4cd7ce9cc60db63455a67eaffcd5170bc7a990e6315c34',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          'dddc9619a700de2c75c8a385b1d0c272ed414b2b9c2e87e68c151f18390b74c0',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '07f4d2ae56e7bfef94313be2a2c336ded55ddf97325dd7629fa8c32cf010c288',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '429cfc7930f08877c49ca8a6b0a491d27b702570d37da815d7a18694f9ac1956',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            31,
            32,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          'fb478034970c2b5b1323d677cd8e141d2f186cd0f58ebfeca8a225211dd96684',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            31,
            32,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '385f6b391c7944376389681a24985caf2eac10888b717b990c7940aa9fe61446',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 11,
          values: [
            31,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          'a0ea142baf772bee53f45f64099948a6dfc4604ac837673a235d2884cd8fc80f',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 11,
          values: [
            31,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '69e2ad6c3581b920809c14b62f72f1184de45b3fe6918eb9620a6b2e46df5e91',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '2cb649edb842cc5c7519f6b369dbfe23f36e5937ba90a2eeaa73fe352a533e9b',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'd08ef7b3b2b6adef6f07fac96bd53f05c64c093ef726e3f39cf9d5b8b9e9bc31',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '6cebe60a7e815723f39c6c0a868ddd93d48e748a7bef62b8c2a1bfa088398942',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '045e7d12d59dcfb4b9d641aa0d5b478423b61f325c312f5122806a3c1e75a9c7',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-numeric-attachments-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'd345dbef96d4d8b8940946ec6e7aab763f9a48e3eb5ef20f7866703bd0130ec9',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [], attachments: [] },
      },
    ],
  },
  {
    name: 'array-numeric-inherited-edits',
    options: {
      mode: 'array',
      binary: false,
      attachments: { enabled: true, inherited: true },
    },
    initial: {
      file: '1.4.1/array-numeric-inherited-edits/initial.sequence.msgpack',
      sha256:
        '706e670f7f5149df9dc0c0bcbbaf093e1b9fd43545904e2d603b9962f910c2a7',
    },
    gossip: {
      file: '1.4.1/array-numeric-inherited-edits/updates.gossip.msgpack',
      sha256:
        '8d3050daa9c49fb33767617f4e2bbab0106a948eb548f30fcc76d726a6abf84e',
    },
    expected: { length: 0, values: [], attachments: [] },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 8, 'A']],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 7,
        expected: {
          length: 8,
          values: [0, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'A'],
            [1, 2, 'B'],
            [2, 8, 'A'],
          ],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 11,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 16,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 8, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 19,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 32,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 11, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 42,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        stage: 'retirement',
        end: 42,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 58,
        expected: { length: 0, values: [], attachments: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-numeric-inherited-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '706e670f7f5149df9dc0c0bcbbaf093e1b9fd43545904e2d603b9962f910c2a7',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'bff396dd5c14f142201cb90685ecb677b7dbf7178b05165fd15f9fde9ad87aa4',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'a34fb4e98aa975f4c36c6d4c4b44fe380ba654b1f62a68b6d6c5182274c67e51',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'd22d4cfa0d515dda2e2c98bea6548ff036f07176c366d81cc2071573e57173e9',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '34c5030ee560a76991e2e271f787a1f4eb027c7fa98b9a134a7ada7c87c589a1',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 8, 'A']],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '6e7ee9908d43c210185fbd1a1e83553e384a9c90ac17a22995854e50f007334c',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 8, 'A']],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '4295dd8449cc3dda3277c3f54ea16dea941ff4d3de9d78376bda575003bbece4',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          'e7779dec025f65ee37a680dc8753394fdb653579dfe4bb948f7ad258753351c1',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '9c62a96e5accc4735dfda51bd88c0565c90ba0a8ceb6f8ce454a66cd8a9adefd',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '276767b8969e9feffe98793d96cf278f28d6205e8c2f6eb0873b538f886afbd9',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '1749f8b06b64e2f34570c392d4fed0426dceb0895a0aba815d98994cf3b5b6c8',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '9d260ce3e2b4d41873ac48bde8c57d6a2e144e5f0125f5a3d2a70950e758fecb',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '56e6221ddbea65c1da55f00becd00803f7185f693a387ab9391bbe62cea0ffd4',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          'e4fad10660a3c416f75b901f22ec77852983849040886e8627e2b5bc8188eaed',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          'd998b6c6e6dd9d3715de73cfaed0c144945884381eb6ec68c2b0a9ce397aec7a',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 11, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '65dfd245b12c7e3223734e73a8533b7d8bc351d63dcd107fb3bef5ba12962e78',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 11, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '3aad84360d3f8dfa7d9cbdb12a08a3adf0ec89154147533b6703b7864e242996',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '8c254a7956fa790e4e869098c7772ab7e5f7c14134665c4d60905f7636e9f8c5',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'b8a3f0cb895f1fa498c3ac36d2b6e6972bc8f96aaf5fd1323bd3626f2a02461d',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '2cbc4a9129a7f0ee9a52025cf82f4585f217eccc70a3a82aac08b05930659318',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '088dd687c193482042126c797f5af9f08b5a8ce4e43c88ed303ff89361d0ab7c',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-numeric-inherited-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'cc8ecba49b59964c0e85da7a5a4a61f104f8715844e4da47f2e13b14e9866364',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [], attachments: [] },
      },
    ],
  },
  {
    name: 'array-binary-plain-edits',
    options: { mode: 'array', binary: true },
    initial: {
      file: '1.4.1/array-binary-plain-edits/initial.sequence.msgpack',
      sha256:
        'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
    },
    gossip: {
      file: '1.4.1/array-binary-plain-edits/updates.gossip.msgpack',
      sha256:
        '68cb998119b795a90e6177b39dcb51efa63cba4429b29e073b827db90d1ab435',
    },
    expected: { length: 0, values: [] },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 6,
        expected: {
          length: 8,
          values: [0, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 9,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        stage: 'packed-batch',
        end: 12,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 15,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 25,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 32,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        stage: 'retirement',
        end: 32,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 35,
        expected: { length: 0, values: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-binary-plain-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-binary-plain-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-binary-plain-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'd73fe8c26b2c28f9f163e2cd8834724c303287070f4cb2172013857d9b15de8b',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/insert-array-binary.sequence.msgpack',
        sha256:
          '895ddc7f02582052c27e95b97fd703ff83295270cc042b5d1df78cc58ccd013d',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '87e94238ec16521df29bdf7995e9e2997906239d10bc5a6f029ff5a7ded1b2f1',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '140577704cef1f449f7a367c3b402b1015f583fec0fe2d9940a2a291eddb6772',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          'b86930221a1c127ea081553cf9e066c3abcb7046ae3d46bc03a5e4531cfd3ee7',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '639145b9afd1ff277cea372569df6640f496dfb52860902f210c7dd620c69292',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '898ac9216b9ca56b161dd4a90e3a2904094fce43819cdc02daffbc39483ec971',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '20f14b5331290ab962840cc782fd47ddad19a9856e38e70d4e3dbbf560970922',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '2d3daf76511594b1d6d57f7d97c26521ed4d4f04a733b7e5f4a3a54d5898b198',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '32c81d5fdf74f45787df2ceae946cb289edff8e9c833f886c11ab68611e453bb',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          'e86f56dbaf70c167a2e20e37e173fce7ae0eac9dfc0fb0d13d86a57a2307d8a7',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          'b9512c58063df992c0699adc5aee62ec390afc8341016470dec4a9a909a5621e',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '0df9caad883b8a57612936978ce9b08b3920e910b857511a707f7a01722e3820',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '8a7cba9b0a08c5570077ca29fa0765f679f21bd35ed035cafa1ecd3d49ee242d',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '6e1553d9fef4e240e41423680f78ae63cc59736a6453a0506f3fb6d993910eaa',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          'd5c554f323045665cb93438f7b0fbf227f9071b46e749037052f3c1354aca343',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          '7a52339aa3c0baa9078bd74fa22de48a5397a2ac37336ce6f2e036ca0e2d669c',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '06ab758377df2ed97ccc6b8e259ffd7dc24d68ddb83129ae3d0d35371f45e17c',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '07ab0bfc98f3647d33ffe3a4e73b70e705091af678c61c003d4614ac14a8f922',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-binary-plain-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          '5f89135d74b197e16144ae8367096620acbb7b695cf04bef52f414f37e9be910',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
    ],
  },
  {
    name: 'array-binary-plain-missing',
    options: { mode: 'array', binary: true },
    initial: {
      file: '1.4.1/array-binary-plain-missing/initial.sequence.msgpack',
      sha256:
        'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
    },
    gossip: {
      file: '1.4.1/array-binary-plain-missing/updates.gossip.msgpack',
      sha256:
        'f583ce4e3f75856f4df319a6c48d5cea60abce12cfca64c03a762ca38be70005',
    },
    expected: { length: 3, values: [undefined, undefined, undefined] },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'missing-footage',
        end: 1,
        expected: { length: 3, values: [undefined, undefined, undefined] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-binary-plain-missing/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-binary-plain-missing/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
    ],
  },
  {
    name: 'array-binary-plain-large',
    options: { mode: 'array', binary: true },
    initial: {
      file: '1.4.1/array-binary-plain-large/initial.sequence.msgpack',
      sha256:
        'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
    },
    gossip: {
      file: '1.4.1/array-binary-plain-large/updates.gossip.msgpack',
      sha256:
        'b5bc33837abc920d7987ab964d640bb1f022fb4102db814f809babb20041a0cd',
    },
    expected: {
      length: 385,
      values: [
        127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115, 114,
        113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101, 100,
        99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86, 85, 84, 83, 82,
        81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69, 68, 67, 66, 65, 64,
        63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46,
        45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 33, 32, 31, 30, 29, 28,
        27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10,
        9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
        13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
        31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48,
        49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66,
        67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84,
        85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101,
        102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115,
        116, 117, 118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129,
        130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
        144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157,
        158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171,
        172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185,
        186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199,
        200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213,
        214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227,
        228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241,
        242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255,
        256,
      ],
    },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'large-snapshot',
        end: 129,
        expected: {
          length: 385,
          values: [
            127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115,
            114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102,
            101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86,
            85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69,
            68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52,
            51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35,
            34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18,
            17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1,
            2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
            21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
            38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
            55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
            72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88,
            89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104,
            105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117,
            118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
            131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
            144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156,
            157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169,
            170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182,
            183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195,
            196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208,
            209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221,
            222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234,
            235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247,
            248, 249, 250, 251, 252, 253, 254, 255, 256,
          ],
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-binary-plain-large/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-binary-plain-large/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-binary-plain-large/large-snapshot-array-numeric.sequence.msgpack',
        sha256:
          '3a1356689033c9706aa5389f8fd03b32e84bc6c64cd6e796a2dc163fa2d908b4',
        stage: 'large-snapshot',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 385,
          values: [
            127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115,
            114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102,
            101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86,
            85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69,
            68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52,
            51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35,
            34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18,
            17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1,
            2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
            21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
            38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
            55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
            72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88,
            89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104,
            105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117,
            118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
            131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
            144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156,
            157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169,
            170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182,
            183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195,
            196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208,
            209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221,
            222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234,
            235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247,
            248, 249, 250, 251, 252, 253, 254, 255, 256,
          ],
        },
      },
      {
        file: '1.4.1/array-binary-plain-large/large-snapshot-array-binary.sequence.msgpack',
        sha256:
          'c08f14ce646585506a5b9dba70da1c55186beef4dcdc016b14adb03f05457f9d',
        stage: 'large-snapshot',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 385,
          values: [
            127, 126, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 115,
            114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102,
            101, 100, 99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88, 87, 86,
            85, 84, 83, 82, 81, 80, 79, 78, 77, 76, 75, 74, 73, 72, 71, 70, 69,
            68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, 54, 53, 52,
            51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 39, 38, 37, 36, 35,
            34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18,
            17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 0, 1,
            2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
            21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
            38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54,
            55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71,
            72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88,
            89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104,
            105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117,
            118, 119, 120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
            131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143,
            144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156,
            157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169,
            170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182,
            183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195,
            196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208,
            209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221,
            222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234,
            235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247,
            248, 249, 250, 251, 252, 253, 254, 255, 256,
          ],
        },
      },
    ],
  },
  {
    name: 'array-binary-plain-reverse',
    options: { mode: 'array', binary: true },
    initial: {
      file: '1.4.1/array-binary-plain-reverse/initial.sequence.msgpack',
      sha256:
        'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
    },
    gossip: {
      file: '1.4.1/array-binary-plain-reverse/updates.gossip.msgpack',
      sha256:
        '1e896357535124cdc4b1869414e8661aa6bd860a435d73dc010dd61daa18c468',
    },
    expected: { length: 4, values: [1, 4, 5, 3] },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'reordered-and-duplicated',
        end: 8,
        expected: { length: 4, values: [1, 4, 5, 3] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-binary-plain-reverse/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-binary-plain-reverse/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/array-binary-plain-reverse/reordered-and-duplicated-array-numeric.sequence.msgpack',
        sha256:
          '3435943d05522b1fc9bfe46787d16a282ec722edbedc82435ed5a39a1c36c424',
        stage: 'reordered-and-duplicated',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: [1, 4, 5, 3] },
      },
      {
        file: '1.4.1/array-binary-plain-reverse/reordered-and-duplicated-array-binary.sequence.msgpack',
        sha256:
          'b46bfdc70a31e9e70a6f196e55b60755c594591dce7f4f5eaeba01a511c1c247',
        stage: 'reordered-and-duplicated',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: [1, 4, 5, 3] },
      },
    ],
  },
  {
    name: 'array-binary-attachments-edits',
    options: {
      mode: 'array',
      binary: true,
      attachments: { enabled: true, inherited: false },
    },
    initial: {
      file: '1.4.1/array-binary-attachments-edits/initial.sequence.msgpack',
      sha256:
        '1288cf6bb5eec4c735be4ea6b6ea72e087ae2a35c881f58e029d71aa369b0984',
    },
    gossip: {
      file: '1.4.1/array-binary-attachments-edits/updates.gossip.msgpack',
      sha256:
        '6651fe979b82583e30a35cc6c1e18a0e6087ca74b585cf9441ebd5ce37b8468b',
    },
    expected: { length: 0, values: [], attachments: [] },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 6,
        expected: {
          length: 8,
          values: [0, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'A'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 9,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 12,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 15,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 25,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 32,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        stage: 'retirement',
        end: 32,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 35,
        expected: { length: 0, values: [], attachments: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-binary-attachments-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '10936b3d38f79fdf7cb19d51744e4cf32fa7823aa4dcbbf12302ab19bc54143f',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/empty-array-binary.sequence.msgpack',
        sha256:
          '1288cf6bb5eec4c735be4ea6b6ea72e087ae2a35c881f58e029d71aa369b0984',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'beae729e84d75b0a39ebd77b81fe83c9cd75d2b021a7946e9b4aa70bef62e601',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'e583ca81e1356cc8c25fc91406a7dcfe4fded66765db7209d8544d3f456e0e91',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          'da3d2e80141b5420690c51037d8159949f77bd9595b6418e2d33b59792e871d8',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/extension-array-binary.sequence.msgpack',
        sha256:
          'b2fe21ff9a3c654678f9921998cec234062f76bfe100656c0221111fd35c2269',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '2365a6fc9e465655d98fe7ef9a3ca5b5474e4b11a9fc2f220ac0d38503e0a8bc',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '6dd53e737591fdcfd538650ef6c9d0c108299b6fffa1184444199df680bc5690',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '7c7211b52b04f28d150104a5a92e8caf4175aa49ebd2a7eb6d4429702571b0e7',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          'ab881042f1b72962a71010efb9491de9adc07ef979b00c4620c219f4a03905fe',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          'a97250d8b813da98013e7ea14e555b5f287227cf93fcb50833410fa84701e461',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '96f417d31152082853f798332ac3a64c6b46753a90d77ce7de3ef3ad4392dbc5',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          'af8b80e97dbd09634322bfb5d77ef0bde712da1f0b005781ba8b81d6af2a02f8',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          'fc0ccd29a584bc83e15285d4eb102bd035111af6aa1cf31f7d1d90270cccb057',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '505d0e9a849655d4cfd702757a87df90ebd0f40e9fd3778301601a145d8e469f',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          'abccf6b4800285d6958993edd22443ee8c9290363a4adf79d0179733f19eede7',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 11,
          values: [
            32,
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '22201bb79f7ed7c7cb64fdf283ad0bfd8c17d4b3ca63319abf8f139fcb010436',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          'ad7b219302b3f8bfc2dd739d83fef18ec4249530c4d356c7d68b1a2f4dfe3800',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'f768f0087430f7afc24e0859516939e10cd9dfb4b4972e46e07c13fbc28334d7',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '621ef0858ac75bd05bd395a6055f018f9c74d25a25c5422125fc88e5ea0deef2',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            42,
            41,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '045e7d12d59dcfb4b9d641aa0d5b478423b61f325c312f5122806a3c1e75a9c7',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-binary-attachments-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'd345dbef96d4d8b8940946ec6e7aab763f9a48e3eb5ef20f7866703bd0130ec9',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [], attachments: [] },
      },
    ],
  },
  {
    name: 'array-binary-inherited-edits',
    options: {
      mode: 'array',
      binary: true,
      attachments: { enabled: true, inherited: true },
    },
    initial: {
      file: '1.4.1/array-binary-inherited-edits/initial.sequence.msgpack',
      sha256:
        'bff396dd5c14f142201cb90685ecb677b7dbf7178b05165fd15f9fde9ad87aa4',
    },
    gossip: {
      file: '1.4.1/array-binary-inherited-edits/updates.gossip.msgpack',
      sha256:
        'd45074d6e8a3c1f9f462726cae7bdfec70f2bef76831cdd2ce03610535683b62',
    },
    expected: { length: 0, values: [], attachments: [] },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 8, 'A']],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 6,
        expected: {
          length: 8,
          values: [0, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'A'],
            [1, 2, 'B'],
            [2, 8, 'A'],
          ],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 9,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 12,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 8, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 15,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 25,
        expected: {
          length: 11,
          values: [
            32,
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 11, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 32,
        expected: {
          length: 10,
          values: [
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        stage: 'retirement',
        end: 32,
        expected: {
          length: 10,
          values: [
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 35,
        expected: { length: 0, values: [], attachments: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/array-binary-inherited-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '706e670f7f5149df9dc0c0bcbbaf093e1b9fd43545904e2d603b9962f910c2a7',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'bff396dd5c14f142201cb90685ecb677b7dbf7178b05165fd15f9fde9ad87aa4',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          '708dce25d542934b0e39c15a4981108694da0b4d824bf04d483bfc7176c8edd6',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/insert-array-binary.sequence.msgpack',
        sha256:
          '2a4bf7167171de499e765fc4cb0e368779b5d639dfbb4315dadac7ff99c60e22',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested']],
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          'a2b6903b8e12a9f8cba8da2727fa224eb4e42cfdd553a7ddbcbdb1e6dfa6e84f',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 8, 'A']],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '64cde939c1996043298fa1d57892a1f2a9c8c8f1e69329722c01a612531cf04a',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [0, false, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [[0, 8, 'A']],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '6e8230230c9182ee2fa9da03b556f79f43ccf42cd23df1cf44effc757f72f239',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '5b4dd80c4f5c5f76d23254d6ac575220aa3fd081f5c83f6ffc365578f1abf050',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          'ae51d596cae0dc46b88933685bef20c5ca5206d71c42d98935751f5493bb9d28',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          'd9a7d199272f9f5fc89132266e3b39f7a3837b6b41a175e5895ad81cee684e95',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: [11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'B'],
            [1, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '0f77464435c25e891d2d45f4b7da9ed3aa93cb3e353acff6862af56c27761251',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '18d67341fb0b1d490f9245fd4dee1a76b932c18d4e36af0ad73f46f6ab072fba',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [23, 11, null, 2.5, 'text', { part: 1 }, ['nested'], 9],
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          'f80b6d033a77bf40e0ca85d6361e8c6d8d4d1cda6c6c2a8b292cd66eac6d81c5',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          'caa5fa434d30225ddf19be3bf5ea84a26cd7ff2cd8dc9c2f9016aff3ad5e9307',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            32,
            31,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '67dc4d37a065f20e3a42276863a43e3ff53adf29eff73d412d3735ea6a07cf39',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 11,
          values: [
            32,
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 11, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '031cb62a4fff182a80628b924a04ba9a17b2cf0106f02cf6b8c5145c7d930301',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 11,
          values: [
            32,
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 11, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          'b741bda64a62bee4f397b7559ac161dda5c92fe744b65e993f2f8968d278c749',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '7a915ccea31a475db35b864dbb3a10837dd70626678ced7a7a9c5fe2e17700ab',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'e26278e71dd2fb092ed298debac0dee2576562bcabccb904c3f16190fe44df76',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: [
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          'de4774b92e111f99a8446a6efacc7b90f0abe9a6dc257cdb1bcd430d45f5b656',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: [
            41,
            42,
            23,
            11,
            null,
            2.5,
            'text',
            { part: 1 },
            ['nested'],
            9,
          ],
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '088dd687c193482042126c797f5af9f08b5a8ce4e43c88ed303ff89361d0ab7c',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [], attachments: [] },
      },
      {
        file: '1.4.1/array-binary-inherited-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'cc8ecba49b59964c0e85da7a5a4a61f104f8715844e4da47f2e13b14e9866364',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [], attachments: [] },
      },
    ],
  },
  {
    name: 'text-numeric-plain-edits',
    options: { mode: 'text', binary: false },
    initial: {
      file: '1.4.1/text-numeric-plain-edits/initial.sequence.msgpack',
      sha256:
        '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
    },
    gossip: {
      file: '1.4.1/text-numeric-plain-edits/updates.gossip.msgpack',
      sha256:
        'e209c461c2d983dee3621907a8353bff723b2255a7e6382276cc540d788d1dfd',
    },
    expected: { length: 0, values: '' },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: '' } },
      {
        stage: 'insert',
        end: 1,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        stage: 'extension',
        end: 2,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        stage: 'unacknowledged-removal',
        end: 7,
        expected: { length: 7, values: 'al😀\u0000cd' },
      },
      {
        stage: 'acknowledged-compaction',
        end: 11,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        stage: 'packed-batch',
        end: 16,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        stage: 'concurrent-insert',
        end: 19,
        expected: { length: 9, values: 'fgxl😀\u0000cd' },
      },
      {
        stage: 'concurrent-replace',
        end: 32,
        expected: { length: 10, values: 'fpqxl😀\u0000cd' },
      },
      {
        stage: 'concurrent-remove',
        end: 42,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        stage: 'retirement',
        end: 42,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 58,
        expected: { length: 0, values: '' },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-numeric-plain-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/empty-string-numeric.sequence.msgpack',
        sha256:
          '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/empty-string-binary.sequence.msgpack',
        sha256:
          '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'f4f01edeeb02a958071ee7bc316bf992b0dac8f76b9eb50c9a04c407363cbb24',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'e1899b2adccbf202a769f1eb2bd9471ca65aa2b4692b5836edcc082c111b066f',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/insert-string-numeric.sequence.msgpack',
        sha256:
          '5eeff710cd6b6f86cf6371a719911ea5fd4a1a33816c3e89993fdd11e6ec81b3',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/insert-string-binary.sequence.msgpack',
        sha256:
          'a7b8d6a22992473bd9eb225866deabdb78b44bb3fb1c6cfd53b06eb1cc9f3a7d',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '31a136955c6cdb42e1a2cb246bb255ccdf24a66211f5ff11c8d2d288ac409bb5',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/extension-array-binary.sequence.msgpack',
        sha256:
          'a7223e5b2b081d2b88165b5640d542922a2165f2b85aa31956e63ce8d9838081',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/extension-string-numeric.sequence.msgpack',
        sha256:
          '4446272d117bc820b2851f9f30acfdbf2db577ce4c441f9e4f39268d2bfa75dd',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/extension-string-binary.sequence.msgpack',
        sha256:
          '27bfd4473af06b33ff6dc51bdb83baf83f41c72ba18eb45c36ff168548412837',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          'b5f3531df63f992764dce2786d8fc9b6872fe46e84c92c186d0623f250bfe915',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '332d3cdb4d6ffe4b71cf00cbb2f961e55ee1cab21c30c74062ccf2388b312489',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/unacknowledged-removal-string-numeric.sequence.msgpack',
        sha256:
          'd3246b5265a6e71e80e21dd7148ffbe5f142902f59bb5da59882e34f13efa2a9',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/unacknowledged-removal-string-binary.sequence.msgpack',
        sha256:
          'd261d8f04abb27358a0231c2895c381e595873a48aef33ba47adb5f0187edb43',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '398e64c63957831993e788838e7fe8aa458b31c6b97acba614ae3be559997c89',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          'e65250ed3e9f49f9fc1290ddbb50aac07e34853aec14e46df1bda4b14e308233',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/acknowledged-compaction-string-numeric.sequence.msgpack',
        sha256:
          'a71a977896954e57d16334a5ed92b6b3c98c746774fec5b27c3fb50c517faa8a',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/acknowledged-compaction-string-binary.sequence.msgpack',
        sha256:
          '8e9029e8131e1a7fbbf47decd5d7e5c7b8ec16deabecd2d792c8090675d89968',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          'd00308e32c1969d3b89c165bb7ffcd1d3b507cd14f84e5b7ef8d1aadbf8d157c',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '7551bd745e71ab8639cccd8203eb2d6a8faf6ae32f9b09501a0686ae02a13d09',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/packed-batch-string-numeric.sequence.msgpack',
        sha256:
          '8516fd25e233927b783a9a5644cd65302d3adaff2305cd0044d8e35412a5e282',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/packed-batch-string-binary.sequence.msgpack',
        sha256:
          '82422a0c5bf88a8ab09260d89a40b68feb8466cb629f94400337f0a80640779f',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '4bb3cdfa96fe4dfae49423be9dcdaed09a6446a0bf2466ab6bca999293ede034',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 9, values: 'fgxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          'b5345aa235b1a1da4de98b360c3a61c61df2a0cb2b88d6e3cd91937c37c4c3b3',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 9, values: 'fgxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-insert-string-numeric.sequence.msgpack',
        sha256:
          '135b9ee3df8299e5830fd0a97186f60511a177aa0af12422ce63cc849f3cf723',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 9, values: 'fgxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-insert-string-binary.sequence.msgpack',
        sha256:
          'd721655d92f528077d9700dac63d423dcd35d6c9400da5efeeae767c793962e6',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 9, values: 'fgxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          'abbad83b7bf84eb9da521b27e6c27a87218dbcfc6b8708800167acf75392c676',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 10, values: 'fpqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '84933b86e7dc33f4a77e8a5d0be116472503ad459881334afec866ce902c5d24',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 10, values: 'fpqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-replace-string-numeric.sequence.msgpack',
        sha256:
          'f5807adb57587213fe4d2c31b3246363405145faca1991389766ce7d7e011a85',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 10, values: 'fpqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-replace-string-binary.sequence.msgpack',
        sha256:
          'cf5308f9836274d888381aa3e5d82069537d8c2d676b5c3b08e3e489a73c6490',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 10, values: 'fpqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '74deb01426a4447a51f9a704d278465f7d4ee9be41d622a7330ceac53351d420',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '9abed4f07a526d4c716fc986691505b7787c9881c12c19e3a79099528653a8a9',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-remove-string-numeric.sequence.msgpack',
        sha256:
          '5615173591e3fe065bcf2d434d0b07950c363900d5f0b337fe4ba4d296b62c60',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/concurrent-remove-string-binary.sequence.msgpack',
        sha256:
          '5665fc33eba2211cac597d00d6dffe0c28a6a9f711d93436a5f0ebbcfacadc6e',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'e23ba341b8fdac821f7248df8ae4c19790824c2adae554693b6c56fc7e7bea0f',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '2c2bdc9fbddd16989819a82f69261b0cd20072cf1d0965d545ec2df637a1a936',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/retirement-string-numeric.sequence.msgpack',
        sha256:
          '87ca850ff248bda855aa8a7af843ee1055aa0b2257ee0a26b9514fa80da6f839',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/retirement-string-binary.sequence.msgpack',
        sha256:
          'b54a706a02b86dca640619d9a26d056e3bc0c0866b261fd9fd3fa0526811f8a3',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '07ab0bfc98f3647d33ffe3a4e73b70e705091af678c61c003d4614ac14a8f922',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          '5f89135d74b197e16144ae8367096620acbb7b695cf04bef52f414f37e9be910',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/removed-content-string-numeric.sequence.msgpack',
        sha256:
          '4ff4098951a93f2dcc7572fd89535c1ceeeac41b0ee2336dd7c2db80171aca63',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-edits/removed-content-string-binary.sequence.msgpack',
        sha256:
          '7fbea545726f6acfd1206065a509f61b5f81d804a227fa58a731556f475736d4',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
    ],
  },
  {
    name: 'text-numeric-plain-missing',
    options: { mode: 'text', binary: false },
    initial: {
      file: '1.4.1/text-numeric-plain-missing/initial.sequence.msgpack',
      sha256:
        '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
    },
    gossip: {
      file: '1.4.1/text-numeric-plain-missing/updates.gossip.msgpack',
      sha256:
        '75c22ab26adce217be414bf58ae6fdd15710aff33c656af4b703009107deef17',
    },
    expected: { length: 3, values: '\u0000\u0000\u0000' },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: '' } },
      {
        stage: 'missing-footage',
        end: 1,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-numeric-plain-missing/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-missing/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-missing/empty-string-numeric.sequence.msgpack',
        sha256:
          '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-missing/empty-string-binary.sequence.msgpack',
        sha256:
          '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-missing/missing-footage-array-numeric.sequence.msgpack',
        sha256:
          '04a04655b98637ff40eacca379f2a31b6606983fcb6cfc74dcec926419ac578b',
        stage: 'missing-footage',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
      {
        file: '1.4.1/text-numeric-plain-missing/missing-footage-array-binary.sequence.msgpack',
        sha256:
          '73346bd85757a9268a0b85421d11ba269f54c2a655fafb45fe412421dc1c901c',
        stage: 'missing-footage',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
      {
        file: '1.4.1/text-numeric-plain-missing/missing-footage-string-numeric.sequence.msgpack',
        sha256:
          '3316f9fc2957c55cc9f3e4d13f3ac7aba89e744a54c1b7ced95bf5751273f285',
        stage: 'missing-footage',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
      {
        file: '1.4.1/text-numeric-plain-missing/missing-footage-string-binary.sequence.msgpack',
        sha256:
          '3b19b62db3d9f7bb35856f7648eef11398dc65c680f9890ea742df8270d5149b',
        stage: 'missing-footage',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
    ],
  },
  {
    name: 'text-numeric-plain-large',
    options: { mode: 'text', binary: false },
    initial: {
      file: '1.4.1/text-numeric-plain-large/initial.sequence.msgpack',
      sha256:
        '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
    },
    gossip: {
      file: '1.4.1/text-numeric-plain-large/updates.gossip.msgpack',
      sha256:
        '47c51359255faf3154db7294ac0712e38422fe99cf5bab4a6c8ab466eec0b5e9',
    },
    expected: {
      length: 1152,
      values:
        'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: '' } },
      {
        stage: 'large-snapshot',
        end: 129,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-numeric-plain-large/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-large/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-large/empty-string-numeric.sequence.msgpack',
        sha256:
          '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-large/empty-string-binary.sequence.msgpack',
        sha256:
          '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-large/large-snapshot-array-numeric.sequence.msgpack',
        sha256:
          '83597ed357cf7ebc57dba13fb62acb464f61e61b59d13ebb91eb306f84d0efa0',
        stage: 'large-snapshot',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
      {
        file: '1.4.1/text-numeric-plain-large/large-snapshot-array-binary.sequence.msgpack',
        sha256:
          '0fea2085f271390a956df88aaa1d76b3eaa3376f3e0e1a6a4c22edd8d25c9043',
        stage: 'large-snapshot',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
      {
        file: '1.4.1/text-numeric-plain-large/large-snapshot-string-numeric.sequence.msgpack',
        sha256:
          'c4650eebdc848e69c22197f6aab712874a2af6511d38bc340780288ea082f1f0',
        stage: 'large-snapshot',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
      {
        file: '1.4.1/text-numeric-plain-large/large-snapshot-string-binary.sequence.msgpack',
        sha256:
          'c4c478a330ffea7f8bd98c86e0938a1bf1087a0494ccb2211624eba491f2a64b',
        stage: 'large-snapshot',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
    ],
  },
  {
    name: 'text-numeric-plain-reverse',
    options: { mode: 'text', binary: false },
    initial: {
      file: '1.4.1/text-numeric-plain-reverse/initial.sequence.msgpack',
      sha256:
        '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
    },
    gossip: {
      file: '1.4.1/text-numeric-plain-reverse/updates.gossip.msgpack',
      sha256:
        '3748e6c2a6dee5c2aadaa76100daaab905b8799d924b171cd80cf3df1e67d0ad',
    },
    expected: { length: 4, values: 'aefc' },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: '' } },
      {
        stage: 'reordered-and-duplicated',
        end: 10,
        expected: { length: 4, values: 'aefc' },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-numeric-plain-reverse/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-reverse/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-reverse/empty-string-numeric.sequence.msgpack',
        sha256:
          '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-reverse/empty-string-binary.sequence.msgpack',
        sha256:
          '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-numeric-plain-reverse/reordered-and-duplicated-array-numeric.sequence.msgpack',
        sha256:
          '2846f820d7555a7c803c900dffa58359cb075bf7450ceaacb6162704d591273d',
        stage: 'reordered-and-duplicated',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: 'aefc' },
      },
      {
        file: '1.4.1/text-numeric-plain-reverse/reordered-and-duplicated-array-binary.sequence.msgpack',
        sha256:
          '8fbd51cbfc7fbc7e762ab26df8b315c6feb2486c8faae232503d2000b027aec5',
        stage: 'reordered-and-duplicated',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: 'aefc' },
      },
      {
        file: '1.4.1/text-numeric-plain-reverse/reordered-and-duplicated-string-numeric.sequence.msgpack',
        sha256:
          '6e94002fd38d5099c963b2c310f7cee4b8e961249d9b90e20e161886ad563f54',
        stage: 'reordered-and-duplicated',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 4, values: 'aefc' },
      },
      {
        file: '1.4.1/text-numeric-plain-reverse/reordered-and-duplicated-string-binary.sequence.msgpack',
        sha256:
          'adc711f213353a97e19970ee59c8d62b6a34b496b764609848b2781555dc0511',
        stage: 'reordered-and-duplicated',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 4, values: 'aefc' },
      },
    ],
  },
  {
    name: 'text-numeric-attachments-edits',
    options: {
      mode: 'text',
      binary: false,
      attachments: { enabled: true, inherited: false },
    },
    initial: {
      file: '1.4.1/text-numeric-attachments-edits/initial.sequence.msgpack',
      sha256:
        'a4006ad24b9bee2d82ac32e0d93171d0f83a950086125bbdf1bd28fc3ff91752',
    },
    gossip: {
      file: '1.4.1/text-numeric-attachments-edits/updates.gossip.msgpack',
      sha256:
        '197b234c8a02b51ab7afcd170156d452840a7fdffaf53e3b1c03f2be04945f38',
    },
    expected: { length: 0, values: '', attachments: [] },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 7,
        expected: {
          length: 7,
          values: 'al😀\u0000cd',
          attachments: [
            [0, 1, 'A'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 11,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 16,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 19,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 32,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 42,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        stage: 'retirement',
        end: 42,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 61,
        expected: { length: 0, values: '', attachments: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-numeric-attachments-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '10936b3d38f79fdf7cb19d51744e4cf32fa7823aa4dcbbf12302ab19bc54143f',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/empty-array-binary.sequence.msgpack',
        sha256:
          '1288cf6bb5eec4c735be4ea6b6ea72e087ae2a35c881f58e029d71aa369b0984',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/empty-string-numeric.sequence.msgpack',
        sha256:
          'a4006ad24b9bee2d82ac32e0d93171d0f83a950086125bbdf1bd28fc3ff91752',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/empty-string-binary.sequence.msgpack',
        sha256:
          'ebdd4b59c6f34b540170e3859d3df6aad059fd706cd446f1f65b35f33bb4b10f',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          '600fa77553897089d1096d4526b66214fc38a93d5106a9ec6baad06b267b541d',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/insert-array-binary.sequence.msgpack',
        sha256:
          '0beab69abedb55b6a8781f7e64cdfdabcf4c03e0b6425aaa02184e2ae185144c',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/insert-string-numeric.sequence.msgpack',
        sha256:
          'ae7b9f3644d6c3d855cd838f3e16894bfb5a870497cbcbabfae635e628b38133',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/insert-string-binary.sequence.msgpack',
        sha256:
          '7a8f04161044184cadfc2dc9ab5913153ac0bba9e7d3832ed2eb7a869fc80061',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '8e24de92c3f24d78b3b02fc1c93a411d00eea7bb9829d4a88fad4e90d141d272',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '6b6dc840d436ae724d5b8c137626ad6117b4229ccf2e160a684cb19a01ef794a',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/extension-string-numeric.sequence.msgpack',
        sha256:
          '2ebea6dedabb201216fb6c792833fdf6c5af5869f398fd2acc37383a017848ff',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/extension-string-binary.sequence.msgpack',
        sha256:
          'fe70f564f67ffb165cae0226fec0b31c319744d8eccdf23cad7060c74f9df4e0',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          'e0b84344f86d982ac5fff07182afede52f735c45af061a6f24410c782e67a86b',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '776bf034d683d97eba765e5c656306442eeef881dcf6881d3f5363fb80127261',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/unacknowledged-removal-string-numeric.sequence.msgpack',
        sha256:
          'cad6b1f582b88471f5528cd2595e860f2fa8c665e4c674eb7d1933c0e1a43d6e',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/unacknowledged-removal-string-binary.sequence.msgpack',
        sha256:
          '2a7dcd35176d30c09368b3921d4eb4b3b5b0d04005671ecd151eaf3af4e39c1f',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '954604517e9f376d08b4df04f5f94004430dbf9e5090f4b976c2b5f10b445ba0',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          'b836e4c42222664b6a9ac76dd231a145570d725526e2b2aa3f0a5616603a4a44',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/acknowledged-compaction-string-numeric.sequence.msgpack',
        sha256:
          '93f4972168145e9b8aac66c49d034b8cecaa30a9966f3c9c3b385ac22475e78a',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/acknowledged-compaction-string-binary.sequence.msgpack',
        sha256:
          'c9881f80e256470811cf19a871a6d3877dacd01a6567707478aa9e05bafa2f10',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '7b44a474c1d96768988c02d757ad34cc2eb34bab9038affcc1aeec2d327387e9',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '44eb1bd26e3937b70bcf1faaafbef8b1f6986a1a496e1fe9c786e994acfc09b8',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/packed-batch-string-numeric.sequence.msgpack',
        sha256:
          '2622c5e2777e1ef0771a643f166333395617b3fab80ec833c231a52263deddac',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/packed-batch-string-binary.sequence.msgpack',
        sha256:
          '63a49e6a3d4a74ce8180ab45e17b78d0329feeb35e81b844626bc163bd9cc84d',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          'c1226b608a74f1bce1b64fd9a51517d190a2709e33bb536208c4a8b832387dad',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          '36c7fb94d0711dcab449e814f8809423523c610a4b46266243a221879394bf8e',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-insert-string-numeric.sequence.msgpack',
        sha256:
          '2b0b38f18cec24fd2659d41c4e6353a4366baac6d7f097167199dd1660930e1b',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-insert-string-binary.sequence.msgpack',
        sha256:
          '1dc7bb5a4a1768c45f2350c8a258f874f27ae960dc64688c727f89ff64b1e759',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '66dac08174329b4b3366f1e44a97ad1b848a037957224804890d0738351db30a',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '6d61887a8cf09877e591dbbaa3d00679002027fcd1f5e8fd421472598c3b453c',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-replace-string-numeric.sequence.msgpack',
        sha256:
          'b301722b47f05c515c9979b335c4ad0b4d2fbb53c7e20706a96b31b3dba19338',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-replace-string-binary.sequence.msgpack',
        sha256:
          '7d40af81138c8d04d80a33f0796710b38a21b290f178db65c5d0dbc245daa2c0',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          'a78b7c38d741a19278d55b63f5fcb462e79ff1cfd004e1271888a2e5480a4231',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '3572b1e3682c61f8aeeac32b07eb25c312c51a0a2ff731be17789d6c598ea097',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-remove-string-numeric.sequence.msgpack',
        sha256:
          '46855f9a8f6de7563bf197ddbf812e778761f24b8a1ce1e1c7a97b1c7cde6b57',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/concurrent-remove-string-binary.sequence.msgpack',
        sha256:
          '00b6b25d58f40c0f35ef564f144d4f272c971ef82ae0e741efc537496a324948',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          '7f9b6aeb32a249586e1c45ea87015a56763a054591db416be8b7b4d55f805b3d',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          'c86a0f4ad264928ffb42cd363473fc350427d8cdf2df6ebf8a6d6ad29fe26882',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/retirement-string-numeric.sequence.msgpack',
        sha256:
          'e7bfb32cc8303de333a2f9c90a76d2a18e11830cc883749a02823c33aaf379c4',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/retirement-string-binary.sequence.msgpack',
        sha256:
          '81e804a816b2c0508b9880d7638738a1a7e31da43fa7dd4784070fcdca37573c',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '045e7d12d59dcfb4b9d641aa0d5b478423b61f325c312f5122806a3c1e75a9c7',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'd345dbef96d4d8b8940946ec6e7aab763f9a48e3eb5ef20f7866703bd0130ec9',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/removed-content-string-numeric.sequence.msgpack',
        sha256:
          'a9bcb94d70bdf061e2709eaf8834526c019445a6192cbb207d594a2a1f4e8b81',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-attachments-edits/removed-content-string-binary.sequence.msgpack',
        sha256:
          '24219a255f5a80aa000ae1e7e9ad9416932b20bb732e6ca905e13a41a58bf9a9',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
    ],
  },
  {
    name: 'text-numeric-inherited-edits',
    options: {
      mode: 'text',
      binary: false,
      attachments: { enabled: true, inherited: true },
    },
    initial: {
      file: '1.4.1/text-numeric-inherited-edits/initial.sequence.msgpack',
      sha256:
        '86c0f80819aa9d23142ad9a4c996399497e7f6901b6ad3b67bfd117ac165d621',
    },
    gossip: {
      file: '1.4.1/text-numeric-inherited-edits/updates.gossip.msgpack',
      sha256:
        '429303afbb01ab02833d65442d45292647753ba8fc730221be3b1ea603415a29',
    },
    expected: { length: 0, values: '', attachments: [] },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 7,
        expected: {
          length: 7,
          values: 'al😀\u0000cd',
          attachments: [
            [0, 1, 'A'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 11,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 16,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 19,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 32,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 42,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        stage: 'retirement',
        end: 42,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 58,
        expected: { length: 0, values: '', attachments: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-numeric-inherited-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '706e670f7f5149df9dc0c0bcbbaf093e1b9fd43545904e2d603b9962f910c2a7',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'bff396dd5c14f142201cb90685ecb677b7dbf7178b05165fd15f9fde9ad87aa4',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/empty-string-numeric.sequence.msgpack',
        sha256:
          '86c0f80819aa9d23142ad9a4c996399497e7f6901b6ad3b67bfd117ac165d621',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/empty-string-binary.sequence.msgpack',
        sha256:
          'b018e740f1432975550c6349cb0304ecda92b0ed3cd622d6f97a33df0d891507',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          '9554a66e4dad1823670ed40ded965170308d519950f19e54f1162df0bf4aad8f',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'b331b20321e1048069054a9e59826745eb0ac99d775221b4b96d7fccf10639f1',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/insert-string-numeric.sequence.msgpack',
        sha256:
          '344a2d1e1bc4b7f2ced35970b1fb868e8d761d7bc6ecee25492966ee1e25379a',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/insert-string-binary.sequence.msgpack',
        sha256:
          'f58eea43c2685c9ca2b791416b8f12977e936e85d7d888642321739d6080f094',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          'e1db774e5dc3205ec53e40b00ce1c5cdf718792f99bf4647c3e4d9cec5de9e6c',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '15482d80b3a010a09ba6f786dc6f43b9fb15a26f6a4129b0a959210e1328a04b',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/extension-string-numeric.sequence.msgpack',
        sha256:
          '71a48c1232e879dc259052093a4051789384f600ef61bfd4a65bf26cfc38ccce',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/extension-string-binary.sequence.msgpack',
        sha256:
          '4bf3f0809ec4833ea55a444c9a09c85f4fec98618fdcd4ae37f06ec68ef1bbdc',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          'dd019a3d7951a81aabff781d0664b3a4bd82fac884e0a2fe473f54b7005ca118',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          'f6597b6e3d531305ccc546b6e580271130a3d7203a50e4735459752a14c1fa30',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/unacknowledged-removal-string-numeric.sequence.msgpack',
        sha256:
          'bbbe60ab15a1da992f9588e4f131332259c82c5498e797b51a4ee2c280a30b03',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/unacknowledged-removal-string-binary.sequence.msgpack',
        sha256:
          'd6502d7bd8d5a4e19f473c73848a89229fec06e023eec0cbb7d895f10ef8b492',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          'ee2deb8f3f2a1a979ddbb5372b647cb2d05a0124d9353f52e754cdea822125a5',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '0127606423ed46f826bf353d09258b583023c54cfc3996d8c165729f9c14f19d',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/acknowledged-compaction-string-numeric.sequence.msgpack',
        sha256:
          '6d321bb34e53ee4cc22c6a93844bdb9824b717ecf3fa137c5c525f055cce6759',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/acknowledged-compaction-string-binary.sequence.msgpack',
        sha256:
          'da83f21aca5eeb921ec858b54665646cc03b975fc7df1e72b1b05e409ac0d282',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '64ad369c0990a8df8c41076eb5255b95d6d360282230ce7e21d17f52f4fc29fc',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          'efc650affe43b7b062c4329d91366123d0dc389fd83542d6522fdcdf5b224cb4',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/packed-batch-string-numeric.sequence.msgpack',
        sha256:
          'f7c593e894c36a45e1cfe46e7958a797064150fda5b227617be10d0f39eada2d',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/packed-batch-string-binary.sequence.msgpack',
        sha256:
          '1edd7318b756646d470f8c1a52bac42d3de2050a01f6b89afa8b1b6ad686565e',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '1dabae80b9045462f734633e353cc8bc8d75718f0ff92f4a4a0adc58f6b379dd',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          '0f5ffb739f308aa2cd41ee67373f9d24709bf379cb20cdf0a349334551d27486',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-insert-string-numeric.sequence.msgpack',
        sha256:
          '8f9e46e0af0b80a0073c5be8dff08e6bd8e56b47fcebbda9a644f9f353fadf8a',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-insert-string-binary.sequence.msgpack',
        sha256:
          '86a091b84040d7b412b5dd1f54d633b121a0fa014e4a06b73ef98e3caf9a861a',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '6bb2d5b9746afbdd6cdf933aaf182f0e470ff091c90b45884250b351158c2826',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          'a3a33e11b5f3aeb9b67835b5683482aa9eb536c28ac2651259746ef4cfd36958',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-replace-string-numeric.sequence.msgpack',
        sha256:
          'cbb23683156144dc66f402638d78eb141247102326eace2a9259d63a119c4d00',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-replace-string-binary.sequence.msgpack',
        sha256:
          'b7f79cb8af70b5ce4739b2489eed5ef881fc2b4fe2f6369f1023da53bcb15bcf',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '6b73e1b3c7318ac753886ead4b2c1faeb2a520461df79314e3c3cfb82c04eda8',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          'fa4c2e3d9298a46e0d48622aaf51aefe4ddba5e071e731e1d6df0f29286523bc',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-remove-string-numeric.sequence.msgpack',
        sha256:
          '91446de9ad62fa47f83f1aad950150a61be170036a6d820165c4016213ffad11',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/concurrent-remove-string-binary.sequence.msgpack',
        sha256:
          'ca38085b063547842a037adf7ceb824832bdd8be9358426fca6b362e1e06ea65',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'd748fd35969158fd7331500cec49094264991829069bb3827e372cde165bd220',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '16ad287d0102a35492abdd187ff59828d2bc04023894c470ab74961f698c9f74',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/retirement-string-numeric.sequence.msgpack',
        sha256:
          '4957422a5365bed97bb8196836bcb10aceb661c8bd4c8126dd5e330b4d4a1f9e',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/retirement-string-binary.sequence.msgpack',
        sha256:
          '20e941388ed57b08aaa14bce19c107dc0f7fda99140d0dba1e8f8145d5ddc8b9',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '088dd687c193482042126c797f5af9f08b5a8ce4e43c88ed303ff89361d0ab7c',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'cc8ecba49b59964c0e85da7a5a4a61f104f8715844e4da47f2e13b14e9866364',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/removed-content-string-numeric.sequence.msgpack',
        sha256:
          '3f6319aaab3777fdb7d23a7fc7bc875213de05a879ec0e6e7405d36867883e7e',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-numeric-inherited-edits/removed-content-string-binary.sequence.msgpack',
        sha256:
          'cd80a8bceaad54f23b67ea951ff5b6a2d57db512dcac412917dd9655a21fae1e',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
    ],
  },
  {
    name: 'text-binary-plain-edits',
    options: { mode: 'text', binary: true },
    initial: {
      file: '1.4.1/text-binary-plain-edits/initial.sequence.msgpack',
      sha256:
        '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
    },
    gossip: {
      file: '1.4.1/text-binary-plain-edits/updates.gossip.msgpack',
      sha256:
        '926a8f998f47fc5e71dec0ed3db12198dd6d37915b2a19c698fcfe3ca0181317',
    },
    expected: { length: 0, values: '' },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: '' } },
      {
        stage: 'insert',
        end: 1,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        stage: 'extension',
        end: 2,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        stage: 'unacknowledged-removal',
        end: 6,
        expected: { length: 7, values: 'al😀\u0000cd' },
      },
      {
        stage: 'acknowledged-compaction',
        end: 9,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        stage: 'packed-batch',
        end: 12,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        stage: 'concurrent-insert',
        end: 15,
        expected: { length: 9, values: 'gfxl😀\u0000cd' },
      },
      {
        stage: 'concurrent-replace',
        end: 25,
        expected: { length: 10, values: 'gpqxl😀\u0000cd' },
      },
      {
        stage: 'concurrent-remove',
        end: 32,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        stage: 'retirement',
        end: 32,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 35,
        expected: { length: 0, values: '' },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-binary-plain-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/empty-string-numeric.sequence.msgpack',
        sha256:
          '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/empty-string-binary.sequence.msgpack',
        sha256:
          '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'a21d687d7a273f147a1092b698806539fa4c351487dd0cd71952de7852d97ca6',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'a7d1435a73f73286f255ebe342f46443b74de0dada844acb38cd081af15457e8',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/insert-string-numeric.sequence.msgpack',
        sha256:
          'f9e8e95cd72e7f53aaf19e16a2749771e9dc9ea602fc5839ca82a289a9af6e9d',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/insert-string-binary.sequence.msgpack',
        sha256:
          '59f14b9255855e8bd3f44c2eb98abaa21a14fa244a064d7692851e83ef09444b',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 5, values: 'ab😀\u0000' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          'ff634522f52ec8aa70355d625568bd20d4e5cb4e40e6e4efbca6b7f980a6d985',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '5e5b4221335e5d04345b3b74d2130daa71d25eeda8be3c4c374843c63e2f4947',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/extension-string-numeric.sequence.msgpack',
        sha256:
          '235c8cc7f971a3057b75823e881c35f8053fd29d9651f30c4a3d680b2706b6e5',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/extension-string-binary.sequence.msgpack',
        sha256:
          '5bcd88966d4f53e9f287fba48dcb8e18522b64f17a84d19bc6d7a8d58ff99a2d',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 7, values: 'ab😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '08062816d30a1b89171bca92b9d08061160ee781d4edc52ca426e9223aeea94a',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          'c72413e5ad6cd7f294933f2e37cd0ed0b56e3e1b0ac6c8c9b98489ca2a0b8bcf',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/unacknowledged-removal-string-numeric.sequence.msgpack',
        sha256:
          '915ab7a8e0d3f82fbae8cb26a2bc78c53ff14354bdb2ce74709635db5909c52b',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/unacknowledged-removal-string-binary.sequence.msgpack',
        sha256:
          '468223867d00663a20660dd0674f8eb81c2a3ce4aa978a32cd2e057996f9da86',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '07220518bc54098437e7b8c569b7ea594bc12d97971dc73a6d78ca4c03317be7',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '6dc13f64b92b6a61e4416a99f8ef10108e230fdf205f215c6613823452b65464',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/acknowledged-compaction-string-numeric.sequence.msgpack',
        sha256:
          '37f3f5f1aad43a63960e3dce17912dd617747a3cf08d6dc2cc68d7fb0b649b67',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/acknowledged-compaction-string-binary.sequence.msgpack',
        sha256:
          'e9e1101c2acbe321b3c91ffeebdbeb8cf5c58af1fc0877e5b57ae17863a09596',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 6, values: 'l😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          'c05bb28de6f355ba598e6b7ddef3d56265195c14a708d4122bd89ef82fe4dc2b',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          'eb341240bd90b788b621b2f337706bb00721e2e76de03db84893ba2d2db91856',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/packed-batch-string-numeric.sequence.msgpack',
        sha256:
          '063489ad6c3a7e5301c5505e68290f51911950de033d529b3770a6144b249617',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/packed-batch-string-binary.sequence.msgpack',
        sha256:
          'a10a78da5416a5b90a5ab24d9b83b30de78ae0b9c12da278d0063a998fb1bcf1',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 7, values: 'xl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          'f7136e12453b671bc036b0238be8575b41a451d31e0105c1547f2ad55a47364d',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 9, values: 'gfxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          '07dd7ba8ee3312f2213d76dc897aec6ec3f8630c67cdec943bea782ad865c7e5',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 9, values: 'gfxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-insert-string-numeric.sequence.msgpack',
        sha256:
          '7b3bb7a7e5724c9e2d0f6d1cc938c12cd35d996c8e82b85be911af619b9a79fb',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 9, values: 'gfxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-insert-string-binary.sequence.msgpack',
        sha256:
          'dacdf414c1661c4317c7e0fb96b82584f757de19e4c3e5a63407285852b64dfe',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 9, values: 'gfxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          'c03a5b7e740296710717c56447ca47a9e09714a6bf8bf313df94bd23011eb6d8',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 10, values: 'gpqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '0201ab23788feaebe8483fb5786d62aaf68636c4b34f1515df60041d1451c5da',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 10, values: 'gpqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-replace-string-numeric.sequence.msgpack',
        sha256:
          '4bb6ed9a4467e0dfea4078cbee54a1ce87249b9a544d2ec0c2e63b7bf2d770ed',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 10, values: 'gpqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-replace-string-binary.sequence.msgpack',
        sha256:
          '979273cae4efe63963382277560ed7f25347a8bc684e1c22ccba4c74e9b31573',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 10, values: 'gpqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          'aad41734e58b02a3d5217cd794d7ab8e837ff7b3ef9b259ae30d02308b727145',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          'b211df1bb0586167198f255c4ad352b4b13b42159e360ffeaf9d1352f47748b1',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-remove-string-numeric.sequence.msgpack',
        sha256:
          '7a790d26ddae170c6cd78cb90c638f4cd123d73b2aa233d98aa12eff0d489c68',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/concurrent-remove-string-binary.sequence.msgpack',
        sha256:
          'aa0d2e20d87ab8e74ea72651bc933f4ca75c56f34273dd79310968968f9608a6',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          '3bc2836523dad4c01468eac54e27577085c4567e4f22f9cccd6ef01e46e955b1',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '7f4d24c558b7a5b432c279a9b27645388e7aeab6d9a65386b9d51969f5edd017',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/retirement-string-numeric.sequence.msgpack',
        sha256:
          'b5da1705749c6f3b096e471f397f256a8c676c872ad725c96addd717604e5aa7',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/retirement-string-binary.sequence.msgpack',
        sha256:
          'e89ead6afa440628116a3b306115dc1c082d0cb5bbfe5691195b88093bed6126',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 9, values: 'pqxl😀\u0000cd' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '07ab0bfc98f3647d33ffe3a4e73b70e705091af678c61c003d4614ac14a8f922',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          '5f89135d74b197e16144ae8367096620acbb7b695cf04bef52f414f37e9be910',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/removed-content-string-numeric.sequence.msgpack',
        sha256:
          '4ff4098951a93f2dcc7572fd89535c1ceeeac41b0ee2336dd7c2db80171aca63',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-edits/removed-content-string-binary.sequence.msgpack',
        sha256:
          '7fbea545726f6acfd1206065a509f61b5f81d804a227fa58a731556f475736d4',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
    ],
  },
  {
    name: 'text-binary-plain-missing',
    options: { mode: 'text', binary: true },
    initial: {
      file: '1.4.1/text-binary-plain-missing/initial.sequence.msgpack',
      sha256:
        '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
    },
    gossip: {
      file: '1.4.1/text-binary-plain-missing/updates.gossip.msgpack',
      sha256:
        '1b3a89abe9b517646c78c078630a447c6223a51ce62ed5b629e030e1f9cf32e5',
    },
    expected: { length: 3, values: '\u0000\u0000\u0000' },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: '' } },
      {
        stage: 'missing-footage',
        end: 1,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-binary-plain-missing/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-missing/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-missing/empty-string-numeric.sequence.msgpack',
        sha256:
          '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-missing/empty-string-binary.sequence.msgpack',
        sha256:
          '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-missing/missing-footage-array-numeric.sequence.msgpack',
        sha256:
          '9d36406b1a90fda2cfcfb53ca5219855f3c757cdd98a9a463a36bccb0334baff',
        stage: 'missing-footage',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
      {
        file: '1.4.1/text-binary-plain-missing/missing-footage-array-binary.sequence.msgpack',
        sha256:
          '09c11fd1ec5600039e488a71a95e020ed3f231067051f0684788c3c91ee88569',
        stage: 'missing-footage',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
      {
        file: '1.4.1/text-binary-plain-missing/missing-footage-string-numeric.sequence.msgpack',
        sha256:
          'b88640d1e9009fc202985089e0ad63a9509fe93f5291c8631831b3516d2416b5',
        stage: 'missing-footage',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
      {
        file: '1.4.1/text-binary-plain-missing/missing-footage-string-binary.sequence.msgpack',
        sha256:
          'ecaaa38edce29a6939458c0a207572a7c0be8776f4ce4a95ba55bd1f255a6393',
        stage: 'missing-footage',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 3, values: '\u0000\u0000\u0000' },
      },
    ],
  },
  {
    name: 'text-binary-plain-large',
    options: { mode: 'text', binary: true },
    initial: {
      file: '1.4.1/text-binary-plain-large/initial.sequence.msgpack',
      sha256:
        '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
    },
    gossip: {
      file: '1.4.1/text-binary-plain-large/updates.gossip.msgpack',
      sha256:
        '8b26447a3a1f8aeeace3e0cf756b3aa1c5fb00cb0aa69e344bc75976852f47c1',
    },
    expected: {
      length: 1152,
      values:
        'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: '' } },
      {
        stage: 'large-snapshot',
        end: 129,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-binary-plain-large/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-large/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-large/empty-string-numeric.sequence.msgpack',
        sha256:
          '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-large/empty-string-binary.sequence.msgpack',
        sha256:
          '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-large/large-snapshot-array-numeric.sequence.msgpack',
        sha256:
          '10261af2997e3c3937fe2854368a97792d754ea2085be6954ea5fe8ab543c001',
        stage: 'large-snapshot',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
      {
        file: '1.4.1/text-binary-plain-large/large-snapshot-array-binary.sequence.msgpack',
        sha256:
          '6b8472f9ed231505ab4565772761359a5378205c44bc31c50c9a50c283cbf469',
        stage: 'large-snapshot',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
      {
        file: '1.4.1/text-binary-plain-large/large-snapshot-string-numeric.sequence.msgpack',
        sha256:
          'db886ffcfb315b5db639d3fd80ec24e4de364e9610dbf50db18cd2c967060cf1',
        stage: 'large-snapshot',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
      {
        file: '1.4.1/text-binary-plain-large/large-snapshot-string-binary.sequence.msgpack',
        sha256:
          '1bff69f0f50de4b586bbf9dc85395e6798cce638354a482cf4b0193274edeacf',
        stage: 'large-snapshot',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 1152,
          values:
            'xwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbazyxwvutsrqponmlkjihgfedcbaxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
        },
      },
    ],
  },
  {
    name: 'text-binary-plain-reverse',
    options: { mode: 'text', binary: true },
    initial: {
      file: '1.4.1/text-binary-plain-reverse/initial.sequence.msgpack',
      sha256:
        '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
    },
    gossip: {
      file: '1.4.1/text-binary-plain-reverse/updates.gossip.msgpack',
      sha256:
        '3914811b5fff7178958d46affebf0f09b08a208dacff6a2b36c113434b5ebfd6',
    },
    expected: { length: 4, values: 'aefc' },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: '' } },
      {
        stage: 'reordered-and-duplicated',
        end: 8,
        expected: { length: 4, values: 'aefc' },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-binary-plain-reverse/empty-array-numeric.sequence.msgpack',
        sha256:
          '40b1511928b407ed69e9b650f415978875524751510b56e31346be3f8b78af54',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-reverse/empty-array-binary.sequence.msgpack',
        sha256:
          'e2088e148f550a1877f250a251d55d8edb21e25d288757f4a2fc10f447fc8e39',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-reverse/empty-string-numeric.sequence.msgpack',
        sha256:
          '1b5130e9c012657ddd465830e162af935ff228af26c5becf5ab26fe4ef01d138',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-reverse/empty-string-binary.sequence.msgpack',
        sha256:
          '0326c181d2d1823affbcbe4e58b7f2f373048320fc73d42276cacec5bb90634a',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '' },
      },
      {
        file: '1.4.1/text-binary-plain-reverse/reordered-and-duplicated-array-numeric.sequence.msgpack',
        sha256:
          '1198a59e9e9ab70466063a341cc98cb872c5104173f66a467942b767bfca9463',
        stage: 'reordered-and-duplicated',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: 'aefc' },
      },
      {
        file: '1.4.1/text-binary-plain-reverse/reordered-and-duplicated-array-binary.sequence.msgpack',
        sha256:
          '2df546bed6a91ecb035ad37044a2a4939ff724cfcccfdbb81be200d705b8a92e',
        stage: 'reordered-and-duplicated',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: 'aefc' },
      },
      {
        file: '1.4.1/text-binary-plain-reverse/reordered-and-duplicated-string-numeric.sequence.msgpack',
        sha256:
          '575a5ba7d9464978d7b477dbc8215f674faa2727df4902bc01ce1c3880eb89bb',
        stage: 'reordered-and-duplicated',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 4, values: 'aefc' },
      },
      {
        file: '1.4.1/text-binary-plain-reverse/reordered-and-duplicated-string-binary.sequence.msgpack',
        sha256:
          '4a53ed9fb2313044ae7811b9aba38b988fa55c533ef225ce91efb5d8998d365f',
        stage: 'reordered-and-duplicated',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 4, values: 'aefc' },
      },
    ],
  },
  {
    name: 'text-binary-attachments-edits',
    options: {
      mode: 'text',
      binary: true,
      attachments: { enabled: true, inherited: false },
    },
    initial: {
      file: '1.4.1/text-binary-attachments-edits/initial.sequence.msgpack',
      sha256:
        'ebdd4b59c6f34b540170e3859d3df6aad059fd706cd446f1f65b35f33bb4b10f',
    },
    gossip: {
      file: '1.4.1/text-binary-attachments-edits/updates.gossip.msgpack',
      sha256:
        '660bf993ae23a77052ed8e231d4be848e0177126d3449889af78ba6633ed3f80',
    },
    expected: { length: 0, values: '', attachments: [] },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 6,
        expected: {
          length: 7,
          values: 'al😀\u0000cd',
          attachments: [
            [0, 1, 'A'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 9,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 12,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 15,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 25,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 32,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        stage: 'retirement',
        end: 32,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 35,
        expected: { length: 0, values: '', attachments: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-binary-attachments-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '10936b3d38f79fdf7cb19d51744e4cf32fa7823aa4dcbbf12302ab19bc54143f',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/empty-array-binary.sequence.msgpack',
        sha256:
          '1288cf6bb5eec4c735be4ea6b6ea72e087ae2a35c881f58e029d71aa369b0984',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/empty-string-numeric.sequence.msgpack',
        sha256:
          'a4006ad24b9bee2d82ac32e0d93171d0f83a950086125bbdf1bd28fc3ff91752',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/empty-string-binary.sequence.msgpack',
        sha256:
          'ebdd4b59c6f34b540170e3859d3df6aad059fd706cd446f1f65b35f33bb4b10f',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'dfa1fba418a89046a61e0ff1b1174d41708f352755b60650f05bc352976e22ce',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/insert-array-binary.sequence.msgpack',
        sha256:
          '6fda15e7bebbc37fad628bb5042d458e1baba1c9a7b3004538ff9478621b209a',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/insert-string-numeric.sequence.msgpack',
        sha256:
          'a9fc723276bac16e4df29b3773a99039d9b99761cd94ab630a3fb7324a7a360e',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/insert-string-binary.sequence.msgpack',
        sha256:
          'e2b7de99d5d85d83a2d685129e7bd1b9d40924605255a81ab891031e03bc9e87',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '3aeb13d089dd307cc47b90c8d5804c06358b102fb025ac510621be29fe48f079',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '4ea39038e03946cc5c1697250b3f667dfe483cacbb1a9d4181c18df6163b4e88',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/extension-string-numeric.sequence.msgpack',
        sha256:
          '0be189924a563bf784073306d1ba479f847d01e86b8a1998eac06641902839fc',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/extension-string-binary.sequence.msgpack',
        sha256:
          'd9547c69b56eeaa2cc6859fe8e5448f84748cca0cea388f523292a12724a564e',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          'fd2fa6793dbfb7f71f4a895aa9b6bfbd8baf804d45114c6277664dfcc10f02fd',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '1ef6634c4b27705c32c5b8cc8eb4f00ffc7d5e40075e68887cd9dee4ca1ff30a',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/unacknowledged-removal-string-numeric.sequence.msgpack',
        sha256:
          '29f058b92287e30ad25e34143316a4e3aacc37ffc5634dc069ed836946e0c9af',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/unacknowledged-removal-string-binary.sequence.msgpack',
        sha256:
          '8d4c55661dbf341b39392858b3d16dbc6d1e367290bd2c80b8b6d86c510debfb',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          'ffb21d6f65699e84c1ff3bd2b029f117a5275fef80391051963949d4b08b2cb3',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '7635072a2be3ec8f524c70c926740bdda58314e4846eb858ad3290d3261068ff',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/acknowledged-compaction-string-numeric.sequence.msgpack',
        sha256:
          '77cab15c9c3a5fdb11f838127b5106286e4266b71cb178111361c3e34266e004',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/acknowledged-compaction-string-binary.sequence.msgpack',
        sha256:
          'ed10d1e340b2d89a4be830a4bea6401a894b1de7f4a4832d2e902749758ddcc7',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 4, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          'cd61a2c0ed4ad548ab3a53cb001e2ff898ca3886db698fcc317dc63763bbc3a6',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '0c9fb405be50e80e444d9791a96cbee3cfdce11c4cd275a37d3492f7afc8afaf',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/packed-batch-string-numeric.sequence.msgpack',
        sha256:
          '92af65b5e3c5878799f9d49954b6804b42c4e57961faddbd55f25114f467c464',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/packed-batch-string-binary.sequence.msgpack',
        sha256:
          '2af9b1451cae4a65481a2fc01eb0b55245d96551c48c5e26486c8a482741f3a9',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 5, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          'c6e30bb777981e26f4e04272a48d62e26162a7832c9d8bca52a7f9fb878159d7',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          '15f4ca303cf61dee113dc1e829fb5618fc262f32b1b496f7b5542c2e57b41a66',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-insert-string-numeric.sequence.msgpack',
        sha256:
          '6375f122dbe05b263d767c296972dc15d3a6afe31ee83acd93cf3d8bc97bde65',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-insert-string-binary.sequence.msgpack',
        sha256:
          'e1267e9f723aaf823911d3db8540c2a32d79fd7394a64671ef3523d9baf34ca8',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'fgxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '3fa22a2fb9985fe20a60e2e8f86a8a498631b462ecb2ef8091a3801ae11a5d94',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '170edfaf55edeab06d993c693f6a5651d736e3419832005f17fdcf3ce9eb6861',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-replace-string-numeric.sequence.msgpack',
        sha256:
          'ec7b70beaa9b69e03200a7dd2b6860520c2a0a8a513fd29995e8bd1a8f2b35c0',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-replace-string-binary.sequence.msgpack',
        sha256:
          'ba38959992ad8c7d1d7b503100ced8060e07a5fe52929117388dc69fd6066bc8',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: 'fqpxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'left'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 8, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '9af99f23ee7df623a634e193f23a2505855d30df3f6f78a8409a0a6a75884f14',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          'f98b609f61a9f4013e19280c75735d03289abedfc8a20b7cc402e8b695e58750',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-remove-string-numeric.sequence.msgpack',
        sha256:
          'e33ce94a617ea4ee2b545988c231820ea3bdb35f4de1014c00ba43a5643f3fd9',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/concurrent-remove-string-binary.sequence.msgpack',
        sha256:
          'f05ebe77a62e15685cd05e4881c25586fdc84c98621045198f73588d74d63381',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'f94ac04d932cb131d7690fd804f70000664450ba17f622807e9eef03ef7b3939',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          'bc370440ba9bcc7e1b4b67c45ee6e73b0db7dddf6084cdc9c1fb4ff1c6a2d662',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/retirement-string-numeric.sequence.msgpack',
        sha256:
          '357731797ab6d13cb89a0ab9ef4369469e62221f0e3953316fc610740a45de01',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/retirement-string-binary.sequence.msgpack',
        sha256:
          '1dfd0bcc5fa771c9e725bd5b02fd519652f92813d1a238cec907de2202b378f6',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'qpxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '045e7d12d59dcfb4b9d641aa0d5b478423b61f325c312f5122806a3c1e75a9c7',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'd345dbef96d4d8b8940946ec6e7aab763f9a48e3eb5ef20f7866703bd0130ec9',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/removed-content-string-numeric.sequence.msgpack',
        sha256:
          'a9bcb94d70bdf061e2709eaf8834526c019445a6192cbb207d594a2a1f4e8b81',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-attachments-edits/removed-content-string-binary.sequence.msgpack',
        sha256:
          '24219a255f5a80aa000ae1e7e9ad9416932b20bb732e6ca905e13a41a58bf9a9',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
    ],
  },
  {
    name: 'text-binary-inherited-edits',
    options: {
      mode: 'text',
      binary: true,
      attachments: { enabled: true, inherited: true },
    },
    initial: {
      file: '1.4.1/text-binary-inherited-edits/initial.sequence.msgpack',
      sha256:
        'b018e740f1432975550c6349cb0304ecda92b0ed3cd622d6f97a33df0d891507',
    },
    gossip: {
      file: '1.4.1/text-binary-inherited-edits/updates.gossip.msgpack',
      sha256:
        '1164e2559d98ea098b1244dffb03d4263e76cbe7a3362711709102ca257f695b',
    },
    expected: { length: 0, values: '', attachments: [] },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        stage: 'insert',
        end: 1,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        stage: 'extension',
        end: 2,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 6,
        expected: {
          length: 7,
          values: 'al😀\u0000cd',
          attachments: [
            [0, 1, 'A'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 9,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 12,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 15,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 25,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 32,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        stage: 'retirement',
        end: 32,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 35,
        expected: { length: 0, values: '', attachments: [] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/text-binary-inherited-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '706e670f7f5149df9dc0c0bcbbaf093e1b9fd43545904e2d603b9962f910c2a7',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'bff396dd5c14f142201cb90685ecb677b7dbf7178b05165fd15f9fde9ad87aa4',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/empty-string-numeric.sequence.msgpack',
        sha256:
          '86c0f80819aa9d23142ad9a4c996399497e7f6901b6ad3b67bfd117ac165d621',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/empty-string-binary.sequence.msgpack',
        sha256:
          'b018e740f1432975550c6349cb0304ecda92b0ed3cd622d6f97a33df0d891507',
        stage: 'empty',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          '2f7e3ee7aca009f4109d1af4f13e789cb97121a71027086895ffee458efe5d51',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'b87f65b58435bfc8af7ec8c28d984eccb157b2bfb52fce9f5ff20b9798b25041',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/insert-string-numeric.sequence.msgpack',
        sha256:
          '67f7399ac490e276184aab3fb905741846f8a1d3b5be430558c0a447f22dcc5a',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/insert-string-binary.sequence.msgpack',
        sha256:
          '9d643da9703c21c88750c7a359dba3c0d93ea47658decade71e08f52a166a949',
        stage: 'insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: 'ab😀\u0000',
          attachments: [[0, 5, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          'd34ab98ad5a3e7dbc68b9f541842864fd5c613ccaaede001c7e0485c84ec9b84',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/extension-array-binary.sequence.msgpack',
        sha256:
          'b926311e1660f901c166cf0f18546cee57a15635d95cc1eaead2a55f50b2b829',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/extension-string-numeric.sequence.msgpack',
        sha256:
          '8f804a2c8c59f73b3b92fba174ce2bf067b34363f2767fe4f3fee9ee6b49fe50',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/extension-string-binary.sequence.msgpack',
        sha256:
          'c4df6aebb31727b43862bb0dfc75663f006889137f55b10f4c710b2cd2a64b21',
        stage: 'extension',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'ab😀\u0000cd',
          attachments: [[0, 7, 'A']],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '40bad81771fe3e375a74f19081da85060de4bf37576ccae21701ba9af32ca431',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          'dadb0e8aecdc5cb92caae83938f4e682c9aca4537e626fe980e1eb9acc860e1f',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/unacknowledged-removal-string-numeric.sequence.msgpack',
        sha256:
          '9438cd84252a3509a99218b3b81b5971fb1b50a35acb33bc2ffc9276c825a38b',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/unacknowledged-removal-string-binary.sequence.msgpack',
        sha256:
          'fc129a01716b0e1d5709058fcf7de7d537b71019a1a4c8162e9f24bc146a94fa',
        stage: 'unacknowledged-removal',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '04400d284297c9dedbddba44f071b10dd3570b2c03f4e2baf9fcf17090d27e62',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          'aa967ac7453c958c1a1bafc15e356a9e1ce7fde8d14a023748c0cae68d526363',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/acknowledged-compaction-string-numeric.sequence.msgpack',
        sha256:
          '22077d4f8ca4c656617a87e49bd07062f2594c4c3dc89b2b4a9a0d10a8b11eb5',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/acknowledged-compaction-string-binary.sequence.msgpack',
        sha256:
          'ecd6cfd372e1a38df5019825396bc323a750df2b073f2a61371dfd4f22acae7d',
        stage: 'acknowledged-compaction',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 6,
          values: 'l😀\u0000cd',
          attachments: [
            [0, 1, 'B'],
            [1, 6, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '13167839fa7c0eab6ab8a47bff99d48f5baf047d9d29b259bd93c928fb20f067',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          'b4b11974f9ccc01cf188458b02b26aee6cf869243251ce4c4ede1b291ff1cfae',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/packed-batch-string-numeric.sequence.msgpack',
        sha256:
          'a87b37c2ce1423d8b45e47cad473cee3523292b0a15204854fd74985a43be4ff',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/packed-batch-string-binary.sequence.msgpack',
        sha256:
          '5d2237765e086a6f9b18a1960f00c0eb323527cb0e47bcebc78a20b5cec3872b',
        stage: 'packed-batch',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 7,
          values: 'xl😀\u0000cd',
          attachments: [
            [0, 1, 'D'],
            [1, 2, 'B'],
            [2, 7, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '62c1a9c36df0b6d85be35a2dd7c4d5c7e7b329c31757ab30901d8b41e493f185',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          '396adff8d55f5931002c734f27ad4caa600917b8d66978e9b00753209a702ac9',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-insert-string-numeric.sequence.msgpack',
        sha256:
          '25a12ad252142847d7d29804903746f5099e67ac46f914425ea3372ac9114cbf',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-insert-string-binary.sequence.msgpack',
        sha256:
          'eda0989fcaa9d00a76523660973d0a15711577dd89093e7b95df082cb37082c0',
        stage: 'concurrent-insert',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'gfxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          'f1ed47c0f714cde648ff405227e6d73f021f63e1c6d6ec385e30bf0a8ed4e417',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '2335073b47263a81171816e5f7a44203ae160ec02efda837a2f592ccef995a49',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-replace-string-numeric.sequence.msgpack',
        sha256:
          'aa00b98e92bd459111357ac8418d2bffb1d2d243bbb66518430a3da22d1de8fd',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-replace-string-binary.sequence.msgpack',
        sha256:
          '14d7333856cb203d2d39ec78c96d0d96fc47590732e1db6b3d1fdb9d021eab87',
        stage: 'concurrent-replace',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 10,
          values: 'gpqxl😀\u0000cd',
          attachments: [
            [0, 1, 'right'],
            [1, 2, 'left'],
            [2, 3, 'right'],
            [3, 4, 'D'],
            [4, 5, 'B'],
            [5, 10, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          'dac636bedebabecc7c28da4eceebd1aca2e30bc347dbab30b67e525efa26f57e',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          'fb3576575b37571d42403415501ec8dc9cbeba96376697a2d28dd540cb6b0309',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-remove-string-numeric.sequence.msgpack',
        sha256:
          '17b72e868fa189c7b9ba0f3e12c67b9f54c561e807d8a2f8b75f3722919ca273',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/concurrent-remove-string-binary.sequence.msgpack',
        sha256:
          '17903c184cd26d194568b4c3a64a95fc8acfc6389691150a2efa9d281fd57f94',
        stage: 'concurrent-remove',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'ef2370c0a8c7af929e791ce4b52eb2e64f353b7d797d3cc2581d1857c427c545',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '6c4322e20dc79466c8e536d6d725285c883cc6887489d66401d1bd68e9dcfac7',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/retirement-string-numeric.sequence.msgpack',
        sha256:
          '096475e8dcf7f2851da7b5ef3051a7017d66ed8ba9e4d8d54e8c14019c5cc200',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: false,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/retirement-string-binary.sequence.msgpack',
        sha256:
          '51ada6044af2e019fca5e79f90a70eeaed1a573f9abadf475b895fe4e0d2d64b',
        stage: 'retirement',
        stringEncoded: true,
        binaryEncoded: true,
        expected: {
          length: 9,
          values: 'pqxl😀\u0000cd',
          attachments: [
            [0, 1, 'left'],
            [1, 2, 'right'],
            [2, 3, 'D'],
            [3, 4, 'B'],
            [4, 9, 'A'],
          ],
        },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '088dd687c193482042126c797f5af9f08b5a8ce4e43c88ed303ff89361d0ab7c',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'cc8ecba49b59964c0e85da7a5a4a61f104f8715844e4da47f2e13b14e9866364',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/removed-content-string-numeric.sequence.msgpack',
        sha256:
          '3f6319aaab3777fdb7d23a7fc7bc875213de05a879ec0e6e7405d36867883e7e',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: false,
        expected: { length: 0, values: '', attachments: [] },
      },
      {
        file: '1.4.1/text-binary-inherited-edits/removed-content-string-binary.sequence.msgpack',
        sha256:
          'cd80a8bceaad54f23b67ea951ff5b6a2d57db512dcac412917dd9655a21fae1e',
        stage: 'removed-content',
        stringEncoded: true,
        binaryEncoded: true,
        expected: { length: 0, values: '', attachments: [] },
      },
    ],
  },
  {
    name: 'tuple-fixed-numeric-plain-edits',
    options: { mode: 'tuple-fixed', binary: false },
    initial: {
      file: '1.4.1/tuple-fixed-numeric-plain-edits/initial.sequence.msgpack',
      sha256:
        'bcd0543d58c8f9fc099fa523b27aaf2e4908562eae4a393433df61132d3b4c3b',
    },
    gossip: {
      file: '1.4.1/tuple-fixed-numeric-plain-edits/updates.gossip.msgpack',
      sha256:
        'bcf1c12fff4c5133b86a09a5c084643435b063a9ac552a7ee9d4622d83ed69b8',
    },
    expected: {
      length: 8,
      values: [
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
      ],
    },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'insert',
        end: 3,
        expected: {
          length: 8,
          values: [
            1,
            2,
            3,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'extension',
        end: 4,
        expected: {
          length: 8,
          values: [1, 2, 3, 9, undefined, undefined, undefined, undefined],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 9,
        expected: {
          length: 8,
          values: [1, 11, 3, 9, undefined, undefined, undefined, undefined],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 13,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 18,
        expected: {
          length: 8,
          values: [
            undefined,
            23,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 21,
        expected: {
          length: 8,
          values: [32, 23, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 34,
        expected: {
          length: 8,
          values: [32, 42, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 51,
        expected: {
          length: 8,
          values: [
            undefined,
            42,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'retirement',
        end: 51,
        expected: {
          length: 8,
          values: [
            undefined,
            42,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 67,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          'bcd0543d58c8f9fc099fa523b27aaf2e4908562eae4a393433df61132d3b4c3b',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/empty-array-binary.sequence.msgpack',
        sha256:
          '1ce9a42f9b23948c62d8f23a0ac8fbc40b80cc196c87911798c50d2bfe4cb9ac',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'cb604a3a17aa394ec00f6a3d52d4607388a9d3cd002be959ef2de166c4d02a52',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            1,
            2,
            3,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'd4e46dafff0f1948e614f5930e1365ac9963b7aa569d11d01948cca67f52a2e2',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            1,
            2,
            3,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '66cf6556c6f34870685c4ea39ae2427a355a040c074bb5fc7db84b13a16e7d35',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [1, 2, 3, 9, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/extension-array-binary.sequence.msgpack',
        sha256:
          'fa610d3a66604419dc096a1af233ebc3274fabd14601d1dab8d659ad7d77e4bd',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [1, 2, 3, 9, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '5e35587ddce56187b570e0e33d0196d1788e36d7c1b7c2d27982a59ac3d6afc0',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          'f8fdd4e06ee2e3ca66688de5507968fe4fa601555c5a83d7b1eff1c692820cc4',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          'b2c1eaead570c61dd1cab3e01e4bdaf23c1252c05c9a00a2839c46c9525eacc4',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          'f6874d148d3da4de62f8543c8051e18572bf33494d947ebbd4114557a22b6db1',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          'fb9cd3effb5e4e52d48d50fc1c65e5b70b267f5f7754f10e23217dc2e79174f8',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            23,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '5d5b8a2cc4936494e07acdb634245bef4ae9388e0e3b4bcbde6cd846bb23ea2e',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            23,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '47e8c75f18715ac1fafcbf94fb619aee41af16aacdb5c33e8e716cd59cd3f20f',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [32, 23, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          '0f021ef8d6c209ef25cc328c50b13ec1d9c7de0912d0f07a986a4227590ff4f5',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [32, 23, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          'e4b94b1beb7094228a96f8f13ad6a48931fa34514e15b33a68c88c67c418b23c',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [32, 42, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          '642c85351adce9c67d2e5d6a300500a4733cc90b37e703ae3a968a9b4999a4d4',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [32, 42, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '2070a8641f862bb26ac32f5495ec21be8c73d12e80f6c63163256636ac4625ae',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            42,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '4ccda122c87f20303d876bc850711886f1b0e62e7fe1898c25cfdac7fb5db935',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            42,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          '9d5f79f68f1fc047948e7e75e3c359220c5879b10b6978b929f1b87fbf2593a1',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            42,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          'ebd29aabe9dbaaa3db4ab09494d2c72de2d24b840fc1b85714e932898e03f549',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            42,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '4406923b1bfd93298730e80c25f0a0852cf1b071f6d667045de71578effd07ed',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'cdb4c37f1c5a6c3f52d5818ac905800eadcf1c7eb1baf8f3384b909cabcd7aa9',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
    ],
  },
  {
    name: 'tuple-fixed-numeric-plain-missing',
    options: { mode: 'tuple-fixed', binary: false },
    initial: {
      file: '1.4.1/tuple-fixed-numeric-plain-missing/initial.sequence.msgpack',
      sha256:
        'bcd0543d58c8f9fc099fa523b27aaf2e4908562eae4a393433df61132d3b4c3b',
    },
    gossip: {
      file: '1.4.1/tuple-fixed-numeric-plain-missing/updates.gossip.msgpack',
      sha256:
        'a9a81aa9ece87c538ff73d5db732a7aa03c4c0880ef542fcb5fee3479fe95af5',
    },
    expected: {
      length: 8,
      values: [
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
      ],
    },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'missing-footage',
        end: 3,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/tuple-fixed-numeric-plain-missing/empty-array-numeric.sequence.msgpack',
        sha256:
          'bcd0543d58c8f9fc099fa523b27aaf2e4908562eae4a393433df61132d3b4c3b',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-numeric-plain-missing/empty-array-binary.sequence.msgpack',
        sha256:
          '1ce9a42f9b23948c62d8f23a0ac8fbc40b80cc196c87911798c50d2bfe4cb9ac',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
    ],
  },
  {
    name: 'tuple-fixed-binary-plain-edits',
    options: { mode: 'tuple-fixed', binary: true },
    initial: {
      file: '1.4.1/tuple-fixed-binary-plain-edits/initial.sequence.msgpack',
      sha256:
        '1ce9a42f9b23948c62d8f23a0ac8fbc40b80cc196c87911798c50d2bfe4cb9ac',
    },
    gossip: {
      file: '1.4.1/tuple-fixed-binary-plain-edits/updates.gossip.msgpack',
      sha256:
        '3f19da281a58d3b3ca48055b9d3c533a04f4306b95e0fe0aaaf9cec430539853',
    },
    expected: {
      length: 8,
      values: [
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
      ],
    },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'insert',
        end: 3,
        expected: {
          length: 8,
          values: [
            1,
            2,
            3,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'extension',
        end: 4,
        expected: {
          length: 8,
          values: [1, 2, 3, 9, undefined, undefined, undefined, undefined],
        },
      },
      {
        stage: 'unacknowledged-removal',
        end: 8,
        expected: {
          length: 8,
          values: [1, 11, 3, 9, undefined, undefined, undefined, undefined],
        },
      },
      {
        stage: 'acknowledged-compaction',
        end: 11,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'packed-batch',
        end: 14,
        expected: {
          length: 8,
          values: [
            undefined,
            23,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'concurrent-insert',
        end: 17,
        expected: {
          length: 8,
          values: [31, 23, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        stage: 'concurrent-replace',
        end: 27,
        expected: {
          length: 8,
          values: [31, 41, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        stage: 'concurrent-remove',
        end: 34,
        expected: {
          length: 8,
          values: [
            undefined,
            41,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'retirement',
        end: 34,
        expected: {
          length: 8,
          values: [
            undefined,
            41,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 37,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          'bcd0543d58c8f9fc099fa523b27aaf2e4908562eae4a393433df61132d3b4c3b',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/empty-array-binary.sequence.msgpack',
        sha256:
          '1ce9a42f9b23948c62d8f23a0ac8fbc40b80cc196c87911798c50d2bfe4cb9ac',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          '46336a7bf4353500027dab2ccca07bc1745e835a88982c1563baea7cb8275518',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            1,
            2,
            3,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/insert-array-binary.sequence.msgpack',
        sha256:
          '99c169cb286fe8d231ca83cefea729ae6242dfd57b61346bb9f5b28963031758',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            1,
            2,
            3,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          'c239190886f48acc9422689463214cad2c292c161c765133e72dd80b6d3eccc0',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [1, 2, 3, 9, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/extension-array-binary.sequence.msgpack',
        sha256:
          'c1df712908d79515f7f6d756fb96d61a91e0f7327b58ec9b551afef8794f49ed',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [1, 2, 3, 9, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          'e30eec0ff875873cbcf050d8ec87cfe99ed5fa4dba801dc30857d7600e597811',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '451d0df035def46ab1300f3455ca46bc0bb9f15f5a29c733fe75399e7833703d',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '0970f3bc737ce0e465cb80c469ed6ba20450cc04102abd8c643431e37623b0be',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '5d9fa1fad5f9685a2e7996e6d2c6f25503318aab75420a5822c5a6ab1de207d0',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            11,
            3,
            9,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '06fc03bd99ebef3b9551dbadb7972be222755f60d6d5d7d807363c8457bac4c3',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            23,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          'c4a9e3693f557194ce32e92ec60c68d7903fbcafc2b7f6b5f6719ed111344ce5',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            23,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '4e05078f262ede145dc3e8a95b87ec74848b13a020f0e3581a613ec546fcfaac',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [31, 23, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          'aeeafbc2019835659fb8d5e71eba7d3a5280b77f4ab17962a684c6546b7cfdfc',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [31, 23, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '7a04cb4a3f89d00993fb01c8c2315902a884b5c8de1d3b83ab950288aecb14e6',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [31, 41, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          'b77310968057722ebfadaa939f0ab7d896d472d1a9944dbb21fce7a10638414f',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [31, 41, 3, 21, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '6bbf8189666198866ea388d9312d3576938d7211f4f4823aa86bbd45d3344563',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            41,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '817840c32554a19fce61f8b31aa06c7f798d6c6866ebfc4995fc1f3dd6485656',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            41,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          'a3c41412bfae7af23a18c27f9f6870dc8fee3bae7897ceafd3a3c0e07b542831',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            41,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          'dacd023910f02366813b21c852562792f1a359ba074ce0199df599daf3d92bc6',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            41,
            3,
            21,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          '4406923b1bfd93298730e80c25f0a0852cf1b071f6d667045de71578effd07ed',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          'cdb4c37f1c5a6c3f52d5818ac905800eadcf1c7eb1baf8f3384b909cabcd7aa9',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
    ],
  },
  {
    name: 'tuple-fixed-binary-plain-missing',
    options: { mode: 'tuple-fixed', binary: true },
    initial: {
      file: '1.4.1/tuple-fixed-binary-plain-missing/initial.sequence.msgpack',
      sha256:
        '1ce9a42f9b23948c62d8f23a0ac8fbc40b80cc196c87911798c50d2bfe4cb9ac',
    },
    gossip: {
      file: '1.4.1/tuple-fixed-binary-plain-missing/updates.gossip.msgpack',
      sha256:
        '57d77d4b50b2f007c8729492bca060e134e81d358cf36bdfae9cadb31c25def1',
    },
    expected: {
      length: 8,
      values: [
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
      ],
    },
    replay: [
      {
        stage: 'empty',
        end: 0,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        stage: 'missing-footage',
        end: 3,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/tuple-fixed-binary-plain-missing/empty-array-numeric.sequence.msgpack',
        sha256:
          'bcd0543d58c8f9fc099fa523b27aaf2e4908562eae4a393433df61132d3b4c3b',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
      {
        file: '1.4.1/tuple-fixed-binary-plain-missing/empty-array-binary.sequence.msgpack',
        sha256:
          '1ce9a42f9b23948c62d8f23a0ac8fbc40b80cc196c87911798c50d2bfe4cb9ac',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 8,
          values: [
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
            undefined,
          ],
        },
      },
    ],
  },
  {
    name: 'tuple-dynamic-numeric-plain-edits',
    options: { mode: 'tuple-dynamic', binary: false },
    initial: {
      file: '1.4.1/tuple-dynamic-numeric-plain-edits/initial.sequence.msgpack',
      sha256:
        '7175956d88634ea88add102943fa6d50351b7c4b356b91a9b03bdb3be2af074a',
    },
    gossip: {
      file: '1.4.1/tuple-dynamic-numeric-plain-edits/updates.gossip.msgpack',
      sha256:
        '9e006bd2048c665039665cac68665f99c5f31f15c968759bc746fa54b3983f0a',
    },
    expected: {
      length: 5,
      values: [undefined, undefined, undefined, undefined, undefined],
    },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      { stage: 'insert', end: 3, expected: { length: 3, values: [1, 2, 3] } },
      {
        stage: 'extension',
        end: 4,
        expected: { length: 4, values: [1, 2, 3, 9] },
      },
      {
        stage: 'unacknowledged-removal',
        end: 9,
        expected: { length: 4, values: [1, 11, 3, 9] },
      },
      {
        stage: 'acknowledged-compaction',
        end: 13,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        stage: 'packed-batch',
        end: 18,
        expected: { length: 5, values: [undefined, 23, 3, 21, undefined] },
      },
      {
        stage: 'concurrent-insert',
        end: 21,
        expected: { length: 5, values: [32, 23, 3, 21, undefined] },
      },
      {
        stage: 'concurrent-replace',
        end: 34,
        expected: { length: 5, values: [32, 42, 3, 21, undefined] },
      },
      {
        stage: 'concurrent-remove',
        end: 51,
        expected: { length: 5, values: [undefined, 42, 3, 21, undefined] },
      },
      {
        stage: 'retirement',
        end: 51,
        expected: { length: 5, values: [undefined, 42, 3, 21, undefined] },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 67,
        expected: {
          length: 5,
          values: [undefined, undefined, undefined, undefined, undefined],
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '7175956d88634ea88add102943fa6d50351b7c4b356b91a9b03bdb3be2af074a',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'e8706887e745a9b8135bd5369af3dc995319cfc728a81883bfc31adf35282b65',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          'c9c402efc76feea8d6957b4bb5626ca06f1a14b987511fa3b4526cf92f02d28d',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 3, values: [1, 2, 3] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/insert-array-binary.sequence.msgpack',
        sha256:
          'f78e42150e2f9029c89f047eaf33a5baefefc479a7d0e4a7c25edf076c597ed1',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 3, values: [1, 2, 3] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '5e9af564e481555ac12d82ae9eef27f1b129f992e7d420523e959abd5f2b3b2a',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: [1, 2, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '952d4876d5003382e18ec5b9842af801ace29d0ee1a7f35de96a79b62a1fd0bc',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: [1, 2, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '0d3154091165d02c71bba587bb7e0988089e7055e1e92544d8722791e19189d9',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          '6bed422880b71679299f2e7c9d944ba49bd94c148276c78684daefadb1f53587',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          '58bee94106bb81f0aa24c0d3a250c55b9ba49ff0c38d1df687ba14062f9eba88',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '2f0bc38a82655208bd65912b44b62b01fad3f4d642ce17325388ced0934e9c78',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '5e9a4705aa16e77535a8ee3a58334392176828be3892f4e37a7f4000e3f45195',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [undefined, 23, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '161b76051bf23fac65d92f466f1f9500aa80d0c791b419f3b18e40c84eb9e999',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [undefined, 23, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          '8b27e1c935940a00500023b54f6828dcb4c31f4e49f7ae0672ecfcfbc7750a3a',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [32, 23, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          '20eae4b153d89b06389a1b27c32f399bb8e15ed380fc5d482339fdc51cfe3761',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [32, 23, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          '3c3d9860e3f0623f876f5e5e13f1c02cba53005c30c7c757dd12a0303616ae8f',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [32, 42, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          'a003a3d730055424223bbae4b000fc9c6ded8dd6cd38863be630c114a56c5022',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [32, 42, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          '42907265f776f49a205b810d8a26f88cac5c4028c55b6e13e6f6d6d5af9efcb4',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [undefined, 42, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '19fbd0fbb7c758df574967b95927a81dc1f2d2c114f6aaebcd4f0805ff37e591',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [undefined, 42, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          '1e15f84cbc95004fa9f0d245f20f587aadd4585f7c2fd1f9e857862f7afc7818',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [undefined, 42, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          'b549189576a4a61dc816de8be41409817a8144aa826cee0febc89d5abacab689',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [undefined, 42, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          'c65ce9c293d2b4fc9337608e4336ef4e92193f0ca807afa752d832f3b5d37d55',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: [undefined, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          '396598b7cbfab3faab495ebaada5ac9baaeb1369564f1f3ab2eaf225785a8e8c',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: [undefined, undefined, undefined, undefined, undefined],
        },
      },
    ],
  },
  {
    name: 'tuple-dynamic-numeric-plain-missing',
    options: { mode: 'tuple-dynamic', binary: false },
    initial: {
      file: '1.4.1/tuple-dynamic-numeric-plain-missing/initial.sequence.msgpack',
      sha256:
        '7175956d88634ea88add102943fa6d50351b7c4b356b91a9b03bdb3be2af074a',
    },
    gossip: {
      file: '1.4.1/tuple-dynamic-numeric-plain-missing/updates.gossip.msgpack',
      sha256:
        '658d303d97c4da9a51a90b668bdc22ed73d330a7d33a90f343699f12cf712ecc',
    },
    expected: { length: 3, values: [undefined, undefined, undefined] },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'missing-footage',
        end: 3,
        expected: { length: 3, values: [undefined, undefined, undefined] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-missing/empty-array-numeric.sequence.msgpack',
        sha256:
          '7175956d88634ea88add102943fa6d50351b7c4b356b91a9b03bdb3be2af074a',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/tuple-dynamic-numeric-plain-missing/empty-array-binary.sequence.msgpack',
        sha256:
          'e8706887e745a9b8135bd5369af3dc995319cfc728a81883bfc31adf35282b65',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
    ],
  },
  {
    name: 'tuple-dynamic-binary-plain-edits',
    options: { mode: 'tuple-dynamic', binary: true },
    initial: {
      file: '1.4.1/tuple-dynamic-binary-plain-edits/initial.sequence.msgpack',
      sha256:
        'e8706887e745a9b8135bd5369af3dc995319cfc728a81883bfc31adf35282b65',
    },
    gossip: {
      file: '1.4.1/tuple-dynamic-binary-plain-edits/updates.gossip.msgpack',
      sha256:
        'a94e9b86c42e9614e96406eabe1df6f5730d7d6dfbfbf19aa2cbf6c3dd7c1a5b',
    },
    expected: {
      length: 5,
      values: [undefined, undefined, undefined, undefined, undefined],
    },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      { stage: 'insert', end: 3, expected: { length: 3, values: [1, 2, 3] } },
      {
        stage: 'extension',
        end: 4,
        expected: { length: 4, values: [1, 2, 3, 9] },
      },
      {
        stage: 'unacknowledged-removal',
        end: 8,
        expected: { length: 4, values: [1, 11, 3, 9] },
      },
      {
        stage: 'acknowledged-compaction',
        end: 11,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        stage: 'packed-batch',
        end: 14,
        expected: { length: 5, values: [undefined, 23, 3, 21, undefined] },
      },
      {
        stage: 'concurrent-insert',
        end: 17,
        expected: { length: 5, values: [31, 23, 3, 21, undefined] },
      },
      {
        stage: 'concurrent-replace',
        end: 27,
        expected: { length: 5, values: [31, 41, 3, 21, undefined] },
      },
      {
        stage: 'concurrent-remove',
        end: 34,
        expected: { length: 5, values: [undefined, 41, 3, 21, undefined] },
      },
      {
        stage: 'retirement',
        end: 34,
        expected: { length: 5, values: [undefined, 41, 3, 21, undefined] },
        retire: 2,
      },
      {
        stage: 'removed-content',
        end: 37,
        expected: {
          length: 5,
          values: [undefined, undefined, undefined, undefined, undefined],
        },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/empty-array-numeric.sequence.msgpack',
        sha256:
          '7175956d88634ea88add102943fa6d50351b7c4b356b91a9b03bdb3be2af074a',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/empty-array-binary.sequence.msgpack',
        sha256:
          'e8706887e745a9b8135bd5369af3dc995319cfc728a81883bfc31adf35282b65',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/insert-array-numeric.sequence.msgpack',
        sha256:
          '3e69e8f77733370618541d885f0924d86e9145aeebf4674b63b98258ce0789c8',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 3, values: [1, 2, 3] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/insert-array-binary.sequence.msgpack',
        sha256:
          '82e1d4f8549a0ed11aa80ac774f143a995d8c8cc76bcb4f79d122b736acfd506',
        stage: 'insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 3, values: [1, 2, 3] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/extension-array-numeric.sequence.msgpack',
        sha256:
          '1ae659b7d3a37c3daa07a3cd93e7c2ae5457214905af8d28857b14f321f9d433',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: [1, 2, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/extension-array-binary.sequence.msgpack',
        sha256:
          '8fe2fba4ae9ddb22bf64a67a3d4d7af2fa008bf80bfdebb21720604978bdc201',
        stage: 'extension',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: [1, 2, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/unacknowledged-removal-array-numeric.sequence.msgpack',
        sha256:
          '3daba8373d1b9a3b3f37c50891456fd181362a85b6ace88798276b69e7b5dbc4',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/unacknowledged-removal-array-binary.sequence.msgpack',
        sha256:
          'db82e2eff3a45636dbeb08455165fcb5ae2776fa7b5a6eec7006dda7fc9c87c9',
        stage: 'unacknowledged-removal',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/acknowledged-compaction-array-numeric.sequence.msgpack',
        sha256:
          'db6e1c422293500544d1312f6dbcef02062a119b922f8896c1d1def22b50edf3',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/acknowledged-compaction-array-binary.sequence.msgpack',
        sha256:
          '5a100f42d0b68f1961f12eb1f893468763dd0a167c43c0540abd4be785c82354',
        stage: 'acknowledged-compaction',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 4, values: [undefined, 11, 3, 9] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/packed-batch-array-numeric.sequence.msgpack',
        sha256:
          '27299120369d45b13423b6b69ac648762b27ac41af900acc67fa587353b072e7',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [undefined, 23, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/packed-batch-array-binary.sequence.msgpack',
        sha256:
          '8d87d28ebc4b598712b3f5bab7560ef7f9db3ed7deaea64344ba9b128476c145',
        stage: 'packed-batch',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [undefined, 23, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/concurrent-insert-array-numeric.sequence.msgpack',
        sha256:
          'a57f4eff77ce5ec3382ef83c9639647be3fd3c01e10be7d2a9cacb011d97e558',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [31, 23, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/concurrent-insert-array-binary.sequence.msgpack',
        sha256:
          '414427bd5b7e95b432254ca7af126d868d73a08e68fd880a3c3150172d22e3cd',
        stage: 'concurrent-insert',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [31, 23, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/concurrent-replace-array-numeric.sequence.msgpack',
        sha256:
          'a57171f0501648ceb7a8b0fe8c9c362dd40da80afe51538364cc6b754a5c0a9b',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [31, 41, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/concurrent-replace-array-binary.sequence.msgpack',
        sha256:
          'c95744205fcb679bf33351d7dd115e593554c0a07b5f05c8bf17bb02f9a48a1a',
        stage: 'concurrent-replace',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [31, 41, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/concurrent-remove-array-numeric.sequence.msgpack',
        sha256:
          'e163c0e715dfc67d96f722997987812715aa22a8b696c9f57b653e43cd4dc4e6',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [undefined, 41, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/concurrent-remove-array-binary.sequence.msgpack',
        sha256:
          '394eaae29df8a4e8beff8b6b0d05ae68e0b97cd4fa078413a3e0c9d9c89348b6',
        stage: 'concurrent-remove',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [undefined, 41, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/retirement-array-numeric.sequence.msgpack',
        sha256:
          '7d6a4860cf28e737406a4bd9500e094b8d5ae88476573c56a1903c361b905089',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 5, values: [undefined, 41, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/retirement-array-binary.sequence.msgpack',
        sha256:
          '143a6da0eee9c04c98e9e1192529c809b418a62f5f865368fb16b9ad262b4263',
        stage: 'retirement',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 5, values: [undefined, 41, 3, 21, undefined] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/removed-content-array-numeric.sequence.msgpack',
        sha256:
          'c65ce9c293d2b4fc9337608e4336ef4e92193f0ca807afa752d832f3b5d37d55',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: false,
        expected: {
          length: 5,
          values: [undefined, undefined, undefined, undefined, undefined],
        },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-edits/removed-content-array-binary.sequence.msgpack',
        sha256:
          '396598b7cbfab3faab495ebaada5ac9baaeb1369564f1f3ab2eaf225785a8e8c',
        stage: 'removed-content',
        stringEncoded: false,
        binaryEncoded: true,
        expected: {
          length: 5,
          values: [undefined, undefined, undefined, undefined, undefined],
        },
      },
    ],
  },
  {
    name: 'tuple-dynamic-binary-plain-missing',
    options: { mode: 'tuple-dynamic', binary: true },
    initial: {
      file: '1.4.1/tuple-dynamic-binary-plain-missing/initial.sequence.msgpack',
      sha256:
        'e8706887e745a9b8135bd5369af3dc995319cfc728a81883bfc31adf35282b65',
    },
    gossip: {
      file: '1.4.1/tuple-dynamic-binary-plain-missing/updates.gossip.msgpack',
      sha256:
        'f3272d12fd24b921ae22b457afb210006bfc425e29533db00fe66af5598ee3f1',
    },
    expected: { length: 3, values: [undefined, undefined, undefined] },
    replay: [
      { stage: 'empty', end: 0, expected: { length: 0, values: [] } },
      {
        stage: 'missing-footage',
        end: 3,
        expected: { length: 3, values: [undefined, undefined, undefined] },
      },
    ],
    snapshots: [
      {
        file: '1.4.1/tuple-dynamic-binary-plain-missing/empty-array-numeric.sequence.msgpack',
        sha256:
          '7175956d88634ea88add102943fa6d50351b7c4b356b91a9b03bdb3be2af074a',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: false,
        expected: { length: 0, values: [] },
      },
      {
        file: '1.4.1/tuple-dynamic-binary-plain-missing/empty-array-binary.sequence.msgpack',
        sha256:
          'e8706887e745a9b8135bd5369af3dc995319cfc728a81883bfc31adf35282b65',
        stage: 'empty',
        stringEncoded: false,
        binaryEncoded: true,
        expected: { length: 0, values: [] },
      },
    ],
  },
]

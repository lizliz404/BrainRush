# Word-context pilot pipeline

This is the data-only pilot for future `word.cloze` generation. It is not runtime-integrated: no game code imports `src/data/word-context-pilot.generated.json` yet.

```mermaid
flowchart LR
  PEP[PEP word packs] --> Match[match and score candidates]
  Tatoeba[Tatoeba eng-cmn exports] --> Filter[noise, length, safety, script gates] --> Match
  CEFRJ[CEFR-J vocabulary profile] --> Match
  Match --> Select[500-entry pilot selection and global sentence dedupe]
  Select --> Artifact[compact generated artifact]
  Select --> Validation[validation metrics]
  Select --> Sample[50-item human-review sample]
```

## Rebuild

```bash
npm run build:word-context
npm run test:word-context
```

The builder needs the PEP Words checkout at `/home/liz/dev/pep-words/src/data` unless overridden:

```bash
tsx scripts/build-word-context-pack.ts \
  --pep-words-dir /path/to/pep-words/src/data \
  --cache-root /path/to/cache
```

Default cache root:

```text
~/.cache/brainrush/word-context-pack/
├── tatoeba-2026-12-05/
│   ├── eng-cmn_links.tsv.bz2
│   ├── eng_sentences_detailed.tsv.bz2
│   └── cmn_sentences_detailed.tsv.bz2
└── cefrj-d4e45b75/
    └── cefrj-vocabulary-profile-1.5.csv
```

Missing input files are downloaded automatically from the URLs embedded in `scripts/build-word-context-pack.ts`. Tatoeba exports are weekly snapshots, not immutable release artifacts. Exact reproducibility of the committed pilot therefore means rerunning with byte-identical cached inputs; the artifact records compressed-input SHA-256 hashes, and the validation report pins the resulting canonical-payload checksum. A future weekly export is expected to produce a new revision, not silently overwrite this one.

`--check` regenerates in memory and compares all three committed outputs byte-for-byte:

```bash
tsx scripts/build-word-context-pack.ts --check
```

## Outputs

- `src/data/word-context-pilot.generated.json` — compact columnar pilot artifact, 500 PEP entries, at most 2 unique sentence pairs per entry.
- `docs/evidence/word-context-pilot-validation.json` — deterministic metrics, exact raw/gzip sizes, coverage, filtering, conversion stats, full-pack projections, licensing obligations, and data-quality risks.
- `docs/evidence/word-context-pilot-review-sample.json` — 50 deterministic expanded review items. These are machine-flagged only; none are manually approved.
- `THIRD_PARTY_NOTICES.md` — attribution and license obligations. Do not strip contributor username indexes from the artifact.

## Schema note

The artifact is intentionally columnar rather than a runtime database. `entryFields` and `sentenceFields` name the array columns; vocabularies decode compact indexes for school, script status, match kind, review state, and quality flags. A later runtime worker should write a small typed loader instead of hand-indexing rows in game code.

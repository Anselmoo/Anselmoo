# ![Open-source projects — branching paths form a spectral peak and dissolve into dots](assets/profile/spectrum.svg)

## Most starred repositories

<!-- stars:start -->
| Project | Focus | Stars |
| --- | --- | ---: |
| [SpectraFit](https://github.com/Anselmoo/SpectraFit) | Spectral fitting in Python | 37 |
| [TanabeSugano](https://github.com/Anselmoo/TanabeSugano) | Ligand field diagrams | 22 |
| [mcp-server-analyzer](https://github.com/Anselmoo/mcp-server-analyzer) | Python analysis with Ruff, ty and Vulture | 11 |
| [bashplot](https://github.com/Anselmoo/bashplot) | Terminal plots | 8 |
| [mcp-ai-agent-guidelines](https://github.com/Anselmoo/mcp-ai-agent-guidelines) | Planning and code review | 6 |
| [RBF_NetworkFitting](https://github.com/Anselmoo/RBF_NetworkFitting) | Radial basis function networks | 6 |

<sub>Public repositories · 18 Dec 2026 · [See current stars](https://github.com/Anselmoo?tab=repositories&type=source&sort=stargazers)</sub>
<!-- stars:end -->

## Coding agents & MCP

**[loom](https://github.com/Anselmoo/loom)** links each code change to a design decision, the alternatives the agent rejected and the test that proves the change works.

In [loom’s tally example](https://github.com/Anselmoo/loom#example), decision `D-001` defines the JSON output. To test the `bytes` field, use `"café\n"`. An ASCII-only test would let a character counter pass.

![Counting characters returns 5. Encoding the string as UTF-8 first returns the expected 6 bytes because é becomes C3 A9.](assets/profile/loom.svg)

- **[MCP AI Agent Guidelines](https://github.com/Anselmoo/mcp-ai-agent-guidelines)** provides planning and review tools through a TypeScript MCP server.
- **[Zen of Languages](https://github.com/Anselmoo/mcp-zen-of-languages)** checks whether code follows the idioms of each language.
- **[mcp2mcpb](https://github.com/Anselmoo/mcp2mcpb)** packages MCP servers from PyPI or npm as installable desktop extensions.

## Developer tools & CI/CD

**[repo-release-tools](https://github.com/Anselmoo/repo-release-tools)** checks branch names, commit messages and changelogs locally and in GitHub Actions. Its Python CLI also manages version bumps.

![Example release workflow with repo-release-tools, from local checks to a patch version](assets/profile/release.svg)

- **[bashplot](https://github.com/Anselmoo/bashplot)** plots data directly in a terminal, including over SSH.
- **[VSPlot](https://github.com/Anselmoo/vsplot)** turns tabular files into interactive charts inside VS Code.
- **[Caligo](https://github.com/Anselmoo/caligo-vscode-theme)** generates VS Code themes using the OKLCH colour space.

## Scientific computing

**[SpectraFit](https://github.com/Anselmoo/SpectraFit)** fits overlapping peaks in Python. The residual below shows where the fitted curve misses the data. [View the example data](content/figures/spectrafit-example-3.csv) · [Read the paper](https://doi.org/10.1021/acsomega.3c09262)

![SpectraFit example 3 with data points, fitted curve and residual on a separate scale](assets/profile/fit.svg)

**[SpectraFit-Core](https://github.com/Anselmoo/SpectraFit-Core)** combines a Rust solver and analytical Jacobians with a typed Python API. Parameters can be shared across spectra or linked by expressions. [SoftwareX paper](https://www.sciencedirect.com/science/article/pii/S2352711026008009) · [Reproduce the NIST benchmarks](https://github.com/Anselmoo/SpectraFit-Core-Reproducibility)

- **[TanabeSugano](https://github.com/Anselmoo/TanabeSugano)** calculates how ligand fields change the energy levels of transition metal ions. Its [MCP interface](https://doi.org/10.26434/chemrxiv.15007941/v2) lets agents run the solver.
- **[Useful Optimizer](https://github.com/Anselmoo/useful-optimizer)** benchmarks optimization algorithms on mathematical test functions.

---

**Upstream contributions** · [KerasTuner](https://github.com/keras-team/keras-tuner/pull/843) · [Poetry](https://github.com/python-poetry/poetry/pull/4967) · [Homebrew](https://github.com/Homebrew/homebrew-core/pull/234411) · [ORCA External Tools](https://doi.org/10.5281/zenodo.17961058)

[All repositories](https://github.com/Anselmoo?tab=repositories) · [Publications](https://scholar.google.com/citations?user=5Qb8Jx0AAAAJ)

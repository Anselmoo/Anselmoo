<h1><a href="https://github.com/Anselmoo?tab=repositories"><img src="assets/profile/spectrum.svg" width="100%" alt="Browse all open-source projects"></a></h1>

<h2>Most starred repositories</h2>

<!-- stars:start -->
<table>
  <thead>
    <tr><th>Project</th><th>Focus</th><th align="right">Stars</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="https://github.com/Anselmoo/SpectraFit">SpectraFit</a></td>
      <td>Spectral fitting in Python</td>
      <td align="right"><a href="https://github.com/Anselmoo/SpectraFit/stargazers">37</a></td>
    </tr>
    <tr>
      <td><a href="https://github.com/Anselmoo/TanabeSugano">TanabeSugano</a></td>
      <td>Ligand field diagrams</td>
      <td align="right"><a href="https://github.com/Anselmoo/TanabeSugano/stargazers">22</a></td>
    </tr>
    <tr>
      <td><a href="https://github.com/Anselmoo/mcp-server-analyzer">mcp-server-analyzer</a></td>
      <td>Python analysis with Ruff, ty and Vulture</td>
      <td align="right"><a href="https://github.com/Anselmoo/mcp-server-analyzer/stargazers">11</a></td>
    </tr>
    <tr>
      <td><a href="https://github.com/Anselmoo/bashplot">bashplot</a></td>
      <td>Terminal plots</td>
      <td align="right"><a href="https://github.com/Anselmoo/bashplot/stargazers">8</a></td>
    </tr>
    <tr>
      <td><a href="https://github.com/Anselmoo/mcp-ai-agent-guidelines">mcp-ai-agent-guidelines</a></td>
      <td>Planning and code review</td>
      <td align="right"><a href="https://github.com/Anselmoo/mcp-ai-agent-guidelines/stargazers">6</a></td>
    </tr>
    <tr>
      <td><a href="https://github.com/Anselmoo/RBF_NetworkFitting">RBF_NetworkFitting</a></td>
      <td>Radial basis function networks</td>
      <td align="right"><a href="https://github.com/Anselmoo/RBF_NetworkFitting/stargazers">6</a></td>
    </tr>
  </tbody>
</table>

<p><sub>Public repositories · 18 Dec 2026 · <a href="https://github.com/Anselmoo?tab=repositories&amp;type=source&amp;sort=stargazers">See current stars</a></sub></p>
<!-- stars:end -->

<h2>Coding agents &amp; MCP</h2>

<p><strong><a href="https://github.com/Anselmoo/loom">loom</a></strong> links each code change to a design decision, the alternatives the agent rejected and the test that proves the change works.</p>

<p>In <a href="https://github.com/Anselmoo/loom#example">loom’s tally example</a>, decision <code>D-001</code> defines the JSON output. To test the <code>bytes</code> field, use <code>"café\n"</code>. An ASCII-only test would let a character counter pass.</p>

<p><a href="https://github.com/Anselmoo/loom#example"><img src="assets/profile/loom.svg" width="100%" alt="Explore the loom example. Five characters encode to six UTF-8 bytes because é becomes C3 A9."></a></p>

<ul>
  <li><strong><a href="https://github.com/Anselmoo/mcp-ai-agent-guidelines">MCP AI Agent Guidelines</a></strong> provides planning and review tools through a TypeScript MCP server.</li>
  <li><strong><a href="https://github.com/Anselmoo/mcp-zen-of-languages">Zen of Languages</a></strong> checks whether code follows the idioms of each language.</li>
  <li><strong><a href="https://github.com/Anselmoo/mcp2mcpb">mcp2mcpb</a></strong> packages MCP servers from PyPI or npm as installable desktop extensions.</li>
</ul>

<h2>Developer tools &amp; CI/CD</h2>

<p><strong><a href="https://github.com/Anselmoo/repo-release-tools">repo-release-tools</a></strong> checks branch names, commit messages and changelogs locally and in GitHub Actions. Its Python CLI also manages version bumps.</p>

<p><a href="https://github.com/Anselmoo/repo-release-tools"><img src="assets/profile/release.svg" width="100%" alt="Explore the repo-release-tools workflow from local checks to a patch release."></a></p>

<ul>
  <li><strong><a href="https://github.com/Anselmoo/bashplot">bashplot</a></strong> plots data directly in a terminal, including over SSH.</li>
  <li><strong><a href="https://github.com/Anselmoo/vsplot">VSPlot</a></strong> turns tabular files into interactive charts inside VS Code.</li>
  <li><strong><a href="https://github.com/Anselmoo/caligo-vscode-theme">Caligo</a></strong> generates VS Code themes using the OKLCH colour space.</li>
</ul>

<h2>Scientific computing</h2>

<p><strong><a href="https://github.com/Anselmoo/SpectraFit">SpectraFit</a></strong> fits overlapping peaks in Python. The residual below shows where the fitted curve misses the data. <a href="content/figures/spectrafit-example-3.csv">View the example data</a> · <a href="https://doi.org/10.1021/acsomega.3c09262">Read the paper</a></p>

<p><a href="https://github.com/Anselmoo/SpectraFit"><img src="assets/profile/fit.svg" width="100%" alt="Explore SpectraFit. Example 3 shows data points, a fitted curve and the residual on a separate scale."></a></p>

<p><strong><a href="https://github.com/Anselmoo/SpectraFit-Core">SpectraFit-Core</a></strong> combines a Rust solver and analytical Jacobians with a typed Python API. Parameters can be shared across spectra or linked by expressions. <a href="https://www.sciencedirect.com/science/article/pii/S2352711026008009">SoftwareX paper</a> · <a href="https://github.com/Anselmoo/SpectraFit-Core-Reproducibility">Reproduce the NIST benchmarks</a></p>

<ul>
  <li><strong><a href="https://github.com/Anselmoo/TanabeSugano">TanabeSugano</a></strong> calculates how ligand fields change the energy levels of transition metal ions. Its <a href="https://doi.org/10.26434/chemrxiv.15007941/v2">MCP interface</a> lets agents run the solver.</li>
  <li><strong><a href="https://github.com/Anselmoo/useful-optimizer">Useful Optimizer</a></strong> benchmarks optimization algorithms on mathematical test functions.</li>
</ul>

<hr>

<p><strong>Upstream contributions</strong> · <a href="https://github.com/keras-team/keras-tuner/pull/843">KerasTuner</a> · <a href="https://github.com/python-poetry/poetry/pull/4967">Poetry</a> · <a href="https://github.com/Homebrew/homebrew-core/pull/234411">Homebrew</a> · <a href="https://doi.org/10.5281/zenodo.17961058">ORCA External Tools</a></p>

<p><a href="https://github.com/Anselmoo?tab=repositories">All repositories</a> · <a href="https://scholar.google.com/citations?user=5Qb8Jx0AAAAJ">Publications</a></p>

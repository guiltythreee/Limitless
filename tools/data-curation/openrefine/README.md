# OpenRefine for Limitless data curation

Use the official OpenRefine 3.10.0 release: https://openrefine.org/download.html

Set \`OPENREFINE_HOME\` to its extracted folder, then launch:

- Windows PowerShell: \`./tools/data-curation/openrefine/start-openrefine.ps1\`
- macOS/Linux: \`./tools/data-curation/openrefine/start-openrefine.sh\`

The launcher binds to loopback only (\`127.0.0.1:3333\`) and stores projects under the user's home directory in \`.limitless-openrefine\`. OpenRefine does not provide built-in authentication. Do not expose it on a LAN/public interface or use a tunnel.

Recommended uses: cluster inconsistent topic names, inspect duplicate IDs, normalize units/whitespace, reconcile imported metadata with canonical taxonomy IDs and export a reviewed staging TSV. Always keep the input copy immutable and export a new reviewed file. Do not edit the source-of-truth question bank or generated production exports directly from OpenRefine.

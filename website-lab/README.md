# Ablefield website accessibility lab

Editable baseline source imported from Ablefield_Test_Website_2026-10-07.zip, build 2026.11.05.1 (November 5, 2026).

## Scope

This directory contains the website fixture's 56 original baseline files, including 46 HTML pages and 39 WCAG scenarios. The baseline deliberately retains 36 seeded negative cases and three passing controls. Preserve this branch as a comparison point and make remediation changes on a separate branch.

Connect Ablefield's repository connector to this repository, select the lab/website-baseline branch, and select website-lab/ as the source directory if the connector supports directory selection. If it only reads the default branch, merge the import pull request before refreshing the connector.

## Run and deploy

Serve this directory as the web root with a static web server and open assessment.html for the scenario index. For an Amplify manual deployment, ZIP the contents of this directory so index.html is at the archive root. For a repository deployment, configure website-lab/ as the published directory. This import does not change the existing Amplify deployment.

Retest each changed scenario using its required interaction. Checks include keyboard traversal, modal interaction, viewport or text-size changes, audio autoplay permission, pointer down/drag-out/up, invalid form submission, and cross-page help comparison. A simple crawl does not exercise every scenario.

## Fix verification

1. Start a remediation branch from this baseline.
2. Run the supported Ablefield assessment and associate findings with these source files.
3. Apply and review the proposed fixes in the source HTML, CSS or JavaScript. Changing a config flag alone does not necessarily repair static seeded markup.
4. Publish the changed files to a test deployment and rescan the affected scenarios.
5. Record actual findings and evidence separately from the expected baseline results.

Package structure, links, IDs, scenario mappings, state flags and checksums passed the supplied Python package checks before import. All three shipped baseline JavaScript files passed Node syntax checks. No new live Ablefield scan or browser validation was performed for this repository import. The build's partial and clean variants, controller documents and deployment ZIPs remain in the original package.

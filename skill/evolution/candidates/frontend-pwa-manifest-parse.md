# Candidate: Manifest JSON Syntax Error
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Serve the manifest.json file with the correct application/manifest+json content type and ensure it is valid, strictly-formatted JSON.
Source Context: Web app manifest deployment
Evidence: A trailing comma in the manifest file caused Chrome to silently reject the file and disable PWA installation.

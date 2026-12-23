# Visual evidence for pull requests

1. Use the repository's existing browser verification tools to exercise the affected view or
   interaction in a test environment. Use synthetic data and a fresh test session. Crop to the
   affected UI and inspect the media and surrounding browser chrome before publishing. Exclude
   real data, session information, and secrets.
2. Capture screenshots by default and write local captures into the task's persistent private
   directory outside the delivery working tree so they do not pollute the checkout. Compare the PR
   base and the candidate with the same data,
   starting state, viewport and theme. For a responsive change, use the affected width. Add a
   second width or theme when it verifies a relevant difference or regression risk. Use a labeled
   after screenshot when the state is new. Use a short clip when stills make the interaction,
   focus, animation or order of states hard to judge.
3. In the PR description, embed or link the media using the forge's supported attachments or an
   existing artifact store accessible to reviewers. Label the visible difference, the conditions,
   and the revisions shown. Check that reviewers can open the links and refresh the evidence when
   the delivered rendering changes. Keep the applicable tests and verification results alongside it.
4. If browser capture or publication is unavailable, state the specific limit, what you verified,
   and brief steps to reproduce the affected view or interaction. Link only artifacts that exist
   and that reviewers can access.

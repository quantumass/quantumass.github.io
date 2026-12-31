# soufiane.masmoud.com → nym.so/masmoud

This GitHub Pages site now **redirects to the nym.so bio**:

- Destination: https://nym.so/masmoud
- Custom domain: `soufiane.masmoud.com` (see `CNAME`)
- `quantumass.github.io` redirects to the custom domain, which redirects to nym.

The previous full portfolio (HTML/CSS/JS + résumé PDF) is preserved in this
repository's git history (commits up to `07002fb`). To restore it:

```bash
git revert <redirect-commit>   # or checkout the old tree and push
```

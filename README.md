# Marrow Point clubs

Three made-up sports clubs on the [Open Agentic Web](https://github.com/cognizant-ai-labs/agentic-web), each with its own page and agent network:

- **Harbour Padel Club**: https://marrow-point-clubs.github.io/harbour-padel/ (network `harbour_padel`)
- **Ridge Tennis & Padel**: https://marrow-point-clubs.github.io/ridge-tennis/ (network `ridge_tennis`)
- **Old Mill Squash**: https://marrow-point-clubs.github.io/old-mill-squash/ (network `old_mill_squash`), made with the [club kit](https://mohitb30.github.io/court-hopper/kit/)

Each club's assistant finds free courts with prices and holds one on its own page (the browser asks you to confirm). Other agent sites can read the club's public facts and free times (`get_club_info`, `find_free_slots`, open to every site). [Court Hopper](https://mohitb30.github.io/court-hopper/) may also ask for a hold (`request_hold`), which opens in the club's own window where you type your name; the calling site gets back only the hold code.

The page, its assistant and the bridge share one `ClubStore` (`js/club-store.js`), so everyone gets the same answer. Tests: `node --test "tests/*.test.mjs"` in each club folder. Made-up clubs and data; holds are saved in your browser, without your name, and can be given back on the club's page; no payment.

Built by Mohit Babel with Claude (Anthropic) as an AI coding assistant, on the open-source runtime from cognizant-ai-labs/agentic-web (Apache 2.0, in each `runtime/`). MIT licence for the rest.

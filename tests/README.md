# Release check
Run before every deploy:

    npm run build
    npx vite preview --port 4173 &
    node tests/persistence.test.mjs

Checks that servings (2-14) survive reloads, unversioned saves are not re-converted, and old pounds-era saves convert once.
    node tests/crockpot.test.mjs

Crockpot test: 50 crockpot meals, Crockpot/Soup filter chips, "slow cooker" search, prep-time labels, big-batch note, shopping list (no onions, no zero amounts), and fresh-week picker.
    node tests/filters.test.mjs

Filters test: Step 1 filter panel (on/off switch, chips, live count), Shuffle/Swap/Plan my week only pick matching meals, filters persist after reload, short weeks when few meals match.
    node tests/styles.test.mjs

Styles test: 20 each of Sheet Pan / Grill / Freezer meals, their filter chips and Browse chips, freezer instructions on recipes, and a clean shopping list for a week of them.
    node tests/data.test.mjs     (no browser needed)
    node tests/steps.test.mjs

Data test: family food rules (no onions, Worcestershire, pork or seafood), step amounts add up to the ingredient list at several serving sizes, no zero/NaN amounts.
Steps test: recipe steps show scaled, bold amounts in Browse, Recipes and Cook Mode (Chicken Fried Rice at 6 and 12 servings).
    node tests/share.test.mjs
    node tests/kids.test.mjs

Share test: "Share this week" link between two phones — same meals/servings/list, keeps each phone's avoid list and filters, Undo, Cancel, pasting into Sync, broken links.
Kids test: 20 Kid favorites, their filter and Browse chips, "Make it fun" tips and toddler notes.
    node tests/ux.test.mjs

UX test: screen stays awake while the app is open (asks again after returning, OFF switch in Sync is remembered); checked shopping items sink to the bottom of their aisle and move back up when unchecked.

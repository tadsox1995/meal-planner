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

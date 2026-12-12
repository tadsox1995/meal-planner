import { useState, useEffect, useRef } from "react";

// ============ MEAL POOL (60 meals) ============
const MEALS = [
  { id: 1, name: "Lemon Garlic Chicken, Rice & Broccoli", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF4B", tags: ["chicken", "rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"garlic",qty:"6 cloves",aisle:"Produce"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"salt",qty:"to taste",aisle:"Pantry"},{item:"black pepper",qty:"to taste",aisle:"Pantry"}], steps:["Start the rice first since it takes the longest. Cook per package (usually 2 cups rice + 4 cups water, simmer 18 min). Set a timer. While the rice cooks, move on to the next step right away — they'll finish around the same time.","While rice cooks, pat chicken dry with paper towels. Season both sides generously with 1 tsp salt, 1/2 tsp black pepper, 1 tsp garlic powder.","Heat 3 tbsp olive oil in a large skillet over medium-high heat until shimmering (2 min). Rice should have ~13 min left.","Add chicken, don't move it. Cook 6-7 min per side until deep golden brown and internal temp hits 165F (12-14 min total). When you flip, start the broccoli (next step).","With about 5 min left on the rice, steam broccoli in a covered pot with 1 inch water, 5 min until bright green and tender-crisp. By now rice is nearly done.","Once chicken is done, transfer to a plate. Reduce skillet heat to medium. Add 4 tbsp butter and minced garlic, stir 1 min until fragrant (don't let garlic brown).","Squeeze juice of 2 lemons into pan, scrape up browned bits with a wooden spoon. Rice timer should beep right around now.","Return chicken to pan, spoon sauce over top. Fluff rice with a fork, drain broccoli. Plate everything together."], baby:"Shred small pieces of chicken, soft broccoli florets, rice bits.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 2, name: "Beef Veggie Stir-Fry & Rice", time: "30 min", protein: "3 lbs sirloin strips", emoji: "\uD83E\uDD69", tags: ["beef", "rice"], ingredients: [{item:"sirloin steak strips",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"}], steps:["Start rice first (2 cups rice + 4 cups water, simmer 18 min). Set a timer. While the rice cooks, move on to the next step right away — they'll finish around the same time.","While rice cooks, slice bell peppers into thin strips, cut broccoli into small florets, peel and slice carrots thin on a diagonal. Aim to finish prep in 5-7 min.","In a bowl, toss beef strips with 2 tbsp cornstarch, 2 tbsp soy sauce, and a pinch of salt until coated. Let sit while pan heats — this is your marinade.","Heat 2 tbsp sesame oil in a large skillet or wok over high heat until just starting to smoke (about 2 min). Rice has ~10 min left.","Add beef in a single layer (don't crowd — do in 2 batches if needed). Sear 2-3 min undisturbed, then stir 1 min until browned. Remove to a plate.","Add vegetables to the same pan. Stir-fry 4-5 min until peppers soften but still have crunch.","Add minced garlic, cook 30 seconds until fragrant. Return beef to pan. Rice should be done by now — fluff with a fork.","Pour in remaining 6 tbsp soy sauce, toss everything 1-2 min until glossy. Serve over rice."], baby:"Soft-cooked carrots and rice, tiny beef pieces.", quick:"Short on time? microwave rice pouches (saves ~15 min) and skip the marinade — season right before cooking." },
  { id: 3, name: "Turkey Taco Bowls", time: "25 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF2E", tags: ["turkey", "rice"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"taco seasoning",qty:"2 packets",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"black beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"corn",qty:"1 bag (12 oz)",aisle:"Frozen"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Start rice first (2 cups rice + 4 cups water, 18 min). Set a timer.","While rice cooks, dice bell peppers small. Rinse and drain black beans. Open the corn bag.","Heat a large skillet over medium-high heat, add turkey. Break up with a wooden spoon and cook 8 min until no pink remains (165F), stirring occasionally. Rice has ~10 min left.","Sprinkle 2 packets taco seasoning over turkey, add 1/2 cup water. Simmer on medium-low 5 min until thickened, stirring to coat.","While turkey simmers: heat beans in a small saucepan over low 3-4 min. Microwave corn per bag (3-4 min). Rice timer should beep around now.","Fluff rice with a fork. Warm bowls if you want — layer rice on bottom, then turkey, beans, peppers, corn.","Top with shredded cheese (residual heat melts it) and a dollop of sour cream. Salt to taste."], baby:"Plain rice with shredded cheese and soft black beans." },
  { id: 4, name: "One-Pot Chicken Pasta with Spinach", time: "25 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDF5D", tags: ["chicken", "pasta"], ingredients: [{item:"chicken thighs (boneless)",qty:"3 lbs",aisle:"Proteins"},{item:"penne pasta",qty:"1 lb",aisle:"Grains"},{item:"spinach",qty:"6 oz bag",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"chicken broth",qty:"4 cups",aisle:"Canned"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"heavy cream",qty:"1 cup",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cut chicken thighs into 1-inch cubes. Season with 1 tsp salt and 1/2 tsp black pepper. (One-pot meal — no parallel cooking needed.)","Heat 2 tbsp olive oil in a large Dutch oven or deep pot over medium-high heat.","Add chicken in a single layer, cook 5-6 min stirring occasionally until golden on all sides.","Add minced garlic, cook 30 seconds until fragrant.","Pour in broth and heavy cream, stir to combine. Add pasta, pushing it down into the liquid.","Bring to a gentle boil, then reduce to medium-low. Cover and simmer 12 min, stirring every few minutes so pasta doesn't stick. (Use this time to set the table.)","While that simmers, test pasta — it should be al dente. Stir in spinach handful by handful until wilted (1-2 min).","Turn off heat, stir in parmesan. Let sit 2 min to thicken — sauce coats pasta as it rests. Salt to taste."], baby:"Plain pasta pieces with a little cream sauce." },
  { id: 5, name: "Sheet Pan Steak & Sweet Potato Fries", time: "35 min", protein: "3 lbs steak", emoji: "\uD83E\uDD69", tags: ["steak", "potato"], ingredients: [{item:"steak (sirloin or strip)",qty:"3 lbs",aisle:"Proteins"},{item:"sweet potatoes",qty:"4 large",aisle:"Produce"},{item:"green beans",qty:"1 lb",aisle:"Produce"},{item:"olive oil",qty:"4 tbsp",aisle:"Pantry"},{item:"steak seasoning",qty:"1 bottle (3 oz) (Montreal-style)",aisle:"Pantry"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry",optional:true},{item:"paprika",qty:"2 tsp",aisle:"Pantry",optional:true},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Preheat oven to 425F. Line a large sheet pan with parchment or foil. (Total time ~30 min, mostly hands-off.). The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Cut sweet potatoes into 1/2-inch fries. Toss in a bowl with 2 tbsp olive oil, 1 tsp paprika, 1 tsp garlic powder, 1 tsp salt.","Spread fries on sheet pan in a single layer (don't overcrowd). Bake 15 min — they get a head start since they take longer than steak.","While fries bake, pat steak dry and season both sides with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder. Trim green beans.","After 15 min, pull sheet pan out. Push fries to one side, add green beans tossed with remaining oil to the pan, and place steak on the other side.","Return to oven for 10-12 min (medium-rare: 130F internal; medium: 140F). Use this time to plate or set the table.","Remove steak to a cutting board, top with 2 tbsp butter, tent loosely with foil and rest 5 min — critical for juicy steak.","Slice steak against the grain into thin strips. Serve with fries and green beans straight from the pan."], baby:"Soft sweet potato pieces, tiny steak bits.", quick:"Short on time? frozen fries or microwave the potatoes (saves ~15 min) and pan-sear instead of oven (saves ~10 min)." },
  { id: 6, name: "Chicken & Black Bean Burritos", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF2F", tags: ["chicken", "tortilla"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"black beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"}], steps:["Start rice first (2 cups rice + 4 cups water, 18 min). Set a timer.","While rice cooks, dice chicken into 1/2-inch cubes. Toss with taco seasoning and 2 tbsp water in a bowl until coated.","Heat 2 tbsp olive oil in a large skillet over medium-high heat. Add chicken, spread in a single layer. Rice has ~12 min left.","Cook chicken 8 min, stirring every 2 min, until cooked through and slightly browned (165F internal).","While chicken cooks, dice bell peppers and drain the beans. Add both to the chicken pan once chicken is done. Cook 3-4 min until peppers soften slightly.","By now rice should be done — fluff with a fork. Warm tortillas in microwave (wrap stack in damp paper towel, 30 sec) or dry skillet 15 sec per side.","Assemble: lay tortilla flat, add 1/3 cup rice, 1/2 cup chicken mix, cheese, salsa down the center.","Fold sides in, then roll tightly from the bottom. Optional: toast seam-side down in dry skillet 1 min for crispy finish."], baby:"Rice, shredded cheese, soft black beans on the side.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 7, name: "Ground Beef & Potato Skillet", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD54", tags: ["beef", "potato"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"yukon potatoes",qty:"6",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"shredded cheddar",qty:"1.5 cups",aisle:"Dairy"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"}], steps:["Dice potatoes into 1/2-inch cubes (smaller = faster cooking). One-pan meal — everything goes in the same skillet sequentially.","Heat 3 tbsp olive oil in a large cast iron or nonstick skillet over medium heat.","Add potatoes, sprinkle with 1 tsp salt. Cover and cook 12 min, stirring every 3 min, until fork-tender and golden. While they cook, dice the bell peppers so they're ready.","Push potatoes to one side of pan. Add beef to the empty side, break up and cook 6-8 min over medium-high until browned.","Drain excess fat if needed. (Peppers should already be diced from step 3.)","Add peppers and minced garlic to the pan. Stir everything together, cook 3 min until peppers soften.","Season with 2 tsp paprika, 1/2 tsp salt, 1/4 tsp pepper. Stir to coat.","Top with shredded cheese, cover with lid 2 min until cheese melts. Serve straight from skillet."], baby:"Soft potato pieces, tiny crumbles of beef." },
  { id: 8, name: "Turkey Meatball Pasta", time: "25 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF5D", tags: ["turkey", "pasta"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"spaghetti",qty:"1 lb",aisle:"Grains"},{item:"marinara sauce",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["In a large bowl, combine turkey, breadcrumbs, 2 lightly beaten eggs, 1/2 cup parmesan, 2 tsp garlic powder, 1 tsp salt, 1/2 tsp pepper. Mix gently with hands just until combined (don't overmix or meatballs get tough).","Roll into ~20 golf-ball-sized meatballs, place on a plate.","Heat 2 tbsp olive oil in a large deep skillet over medium-high heat. Also: start a pot of heavily salted water boiling for the pasta — you'll add it later.","Add meatballs, don't crowd. Cook 2 min per side (about 8 min total) to brown on all sides — they won't be cooked through yet.","Pour marinara sauce into the skillet, reduce heat to medium-low. Cover and simmer 10 min, gently turning meatballs halfway, until cooked through (165F internal).","While meatballs simmer, drop pasta into boiling water and cook per package (usually 9-11 min for al dente). Both finish around the same time.","While that simmers, drain pasta, reserving 1/2 cup pasta water in case you need to loosen the sauce.","Toss pasta with a ladle of sauce, plate with meatballs on top, extra sauce, and remaining parmesan."], baby:"Cut meatball into tiny pieces, short pasta with a little sauce.", quick:"Short on time? Use frozen meatballs (saves ~10 min)." },
  { id: 9, name: "Egg Fried Rice & Veggies", time: "20 min", protein: "12 eggs", emoji: "\uD83C\uDF5B", tags: ["eggs", "rice", "quick"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"white rice",qty:"3 cups dry",aisle:"Grains"},{item:"frozen peas and carrots",qty:"2 cups",aisle:"Frozen"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Cook rice per package and spread on a sheet pan to cool (or use day-old rice — fresh rice is too sticky). Cool 10 min in the freezer for fastest results, or use leftover rice for instant start.","While rice cools (or right away if using leftover), crack all eggs into a bowl, whisk with a pinch of salt.","Heat a large nonstick skillet or wok over medium-high heat, add 1 tbsp butter.","Pour in eggs, stir gently 2-3 min until just set but still slightly glossy. Transfer to a plate.","Add 2 tbsp butter to pan, then minced garlic and frozen peas/carrots (no need to thaw). Cook 4 min until carrots are tender.","Add rice to pan, breaking up clumps with a spatula. Press down and let sit 1 min to get slightly crispy, then stir. Repeat 2-3 times (3 min total).","Pour soy sauce and sesame oil around edges of pan, toss to coat evenly.","Fold in scrambled eggs. Taste and add more soy if needed."], baby:"Plain scrambled egg pieces and soft rice.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 10, name: "Chicken Veggie Quesadillas + Sweet Potato", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDDC0", tags: ["chicken", "tortilla"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"spinach",qty:"4 oz",aisle:"Produce"},{item:"sweet potatoes",qty:"3 large",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"}], steps:["Preheat oven to 425F. Cut sweet potatoes into 1-inch wedges, toss with 2 tbsp olive oil, 1 tsp salt, 1 tsp garlic powder. Spread on a sheet pan. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Bake sweet potatoes 20 min, flipping halfway. They run on autopilot while you make quesadillas.","While sweet potatoes bake, dice chicken into 1/2-inch cubes. Toss with taco seasoning and 2 tbsp water in a bowl.","Heat 1 tbsp olive oil in a large skillet over medium-high heat. Cook chicken 8 min, stirring every 2 min, until cooked through (165F internal).","Dice bell peppers (do this while chicken is searing). Add peppers and spinach to chicken pan. Cook 3 min until peppers soften and spinach wilts.","Assemble each quesadilla: tortilla, layer of cheese, chicken mix, another layer of cheese, top tortilla.","Wipe skillet, heat over medium. Cook quesadilla 2-3 min per side until golden brown and cheese is melted. Press down with spatula for even contact. (Sweet potatoes should be done around now.)","Rest quesadilla 1 min on cutting board, then slice into wedges with a pizza cutter. Serve with sweet potato wedges."], baby:"Soft sweet potato mashed, small cheese and chicken bits.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 11, name: "Garlic Butter Chicken & Mashed Potatoes", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDDC8", tags: ["chicken", "potato"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"yukon potatoes",qty:"9",aisle:"Produce"},{item:"butter",qty:"1 stick",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic",qty:"6 cloves",aisle:"Produce"},{item:"green beans",qty:"1 lb",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"parsley",qty:"small bunch",aisle:"Produce"}], steps:["Peel and quarter potatoes. Place in a large pot, cover with cold water and 1 tbsp salt. Bring to a boil, then simmer 15-18 min until fork-tender. While potatoes boil, move on to the next step.","Meanwhile, pat chicken dry and season both sides with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder.","Heat 2 tbsp olive oil in a large skillet over medium-high heat until shimmering.","Add chicken, cook 6-7 min per side until deep golden brown and 165F internal. Transfer to a plate.","Trim green beans and steam in a covered pot with 1 inch water, 5 min until tender-crisp.","Drain potatoes, return to pot. Add 6 tbsp butter, 1/2 cup milk, 1 tsp salt. Mash with a potato masher until smooth but with some texture.","In the chicken pan, reduce heat to medium-low, add 2 tbsp butter and minced garlic. Stir 1 min until fragrant (don't let garlic brown).","Pour garlic butter over chicken, top with chopped parsley. Serve with mashed potatoes and green beans."], baby:"Mashed potato with no seasoning, soft green beans.", quick:"Short on time? Use instant mashed potatoes (saves ~15 min)." },
  { id: 12, name: "Beef & Rice Taco Skillet", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF36", tags: ["beef", "rice"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"taco seasoning",qty:"2 packets",aisle:"Pantry"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Heat a large deep skillet over medium-high heat. Add beef, break up with wooden spoon.","Cook 8 min until browned, stirring to crumble. Drain excess fat.","Sprinkle taco seasoning over beef, add diced tomatoes with juice, drained beans, uncooked rice, and 2 cups water. Stir to combine.","Bring to a boil, then reduce heat to low. Cover and simmer 18 min without stirring (this cooks the rice evenly).","Dice bell pepper while it cooks.","Remove lid, add bell pepper, stir gently. Cover 3 more min.","Top with shredded cheese in an even layer, cover 2 min until cheese melts.","Serve with a dollop of sour cream. Salt to taste."], baby:"Scoop rice and beans with a little cheese.", quick:"Short on time? microwave rice pouches (saves ~15 min)." },
  { id: 13, name: "Chicken Alfredo Pasta", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF5D", tags: ["chicken", "pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"fettuccine",qty:"1 lb",aisle:"Grains"},{item:"heavy cream",qty:"2 cups",aisle:"Dairy"},{item:"parmesan",qty:"2 cups",aisle:"Dairy"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (usually 10-11 min for al dente). Reserve 1 cup pasta water before draining. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Meanwhile, slice chicken horizontally into thinner cutlets if thick. Season with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder.","Heat 2 tbsp olive oil in a large skillet over medium-high heat. Cook chicken 6 min per side until golden brown and 165F internal.","Transfer chicken to a cutting board, rest 5 min, then slice into strips.","Steam broccoli florets in a covered pot with 1 inch water, 5 min until tender-crisp.","In the chicken pan over medium heat, melt 4 tbsp butter. Add minced garlic, stir 1 min.","Pour in heavy cream and whisk. Simmer 2 min, then whisk in parmesan until smooth. Add pasta water as needed for creamy consistency.","Toss pasta and broccoli in sauce. Plate, top with sliced chicken and more parmesan."], baby:"Plain pasta pieces with a little sauce, soft broccoli." },
  { id: 14, name: "Turkey Stuffed Peppers", time: "35 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF36", tags: ["turkey", "rice"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"8 large",aisle:"Produce"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 400F. Cook rice per package (3/4 cup rice + 1.5 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Halve bell peppers lengthwise, remove stems and seeds. Place cut-side up in a baking dish.","Heat 2 tbsp olive oil in a large skillet over medium-high heat. Add turkey and minced garlic. Cook 8 min, breaking up with spoon, until no pink remains (165F).","Season with italian seasoning, 1 tsp salt, 1/2 tsp pepper.","In a large bowl, combine cooked rice, turkey, drained diced tomatoes, and 1 cup of the cheese.","Spoon filling into pepper halves, mounding slightly. Top with remaining cheese.","Cover dish with foil, bake 18 min.","Uncover, bake 5 more min until cheese is bubbly and slightly golden. Let rest 3 min before serving."], baby:"Scoop filling, mash pepper piece, small cheese bits.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 15, name: "Steak Fajita Bowls", time: "20 min", protein: "3 lbs steak", emoji: "\uD83C\uDF2F", tags: ["steak", "rice", "quick"], ingredients: [{item:"flank or skirt steak",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"lime",qty:"2",aisle:"Produce"},{item:"fajita seasoning",qty:"2 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"shredded Mexican blend",qty:"1 cup",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Cook rice per package, squeezing in juice of 1 lime and 1 tbsp olive oil while cooking for flavor.","Pat steak dry with paper towels — this is key for a good sear. Season both sides generously with fajita seasoning.","Slice bell peppers into thin strips.","Heat 2 tbsp olive oil in a large cast iron or heavy skillet over high heat until just smoking.","Add steak, don't move it. Sear 4 min, flip, sear 4 min on other side (medium-rare). Transfer to cutting board, rest 5 min.","Add 1 tbsp oil to the same pan, reduce to medium-high. Add peppers, cook 5 min until slightly charred but still crisp.","Slice steak thinly against the grain (look for the muscle fibers, cut perpendicular).","Build bowls: rice on bottom, drained beans, steak, peppers, cheese, dollop of sour cream. Squeeze second lime over top."], baby:"Rice with soft pepper pieces, tiny steak bits.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 16, name: "Chicken Fried Rice", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF5A", tags: ["chicken", "rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"3 cups dry",aisle:"Grains"},{item:"eggs",qty:"4",aisle:"Dairy"},{item:"frozen peas and carrots",qty:"2 cups",aisle:"Frozen"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Cook rice per package and spread on a sheet pan to cool 10 min (day-old is even better — fresh rice gets mushy).","Dice chicken into 1/2-inch cubes. Season with 1/2 tsp salt.","Whisk eggs in a small bowl with a pinch of salt.","Heat 1 tbsp sesame oil in a large nonstick skillet or wok over medium-high heat. Add chicken, cook 6-7 min until golden and 165F. Transfer to a plate.","Add 1 tbsp butter to pan, pour in eggs. Scramble softly 2 min, set aside with chicken.","Melt remaining 2 tbsp butter, add minced garlic and frozen peas/carrots. Cook 4 min until carrots tender.","Add rice, break up clumps. Press down and let sit 1 min, stir. Repeat for 3 min total.","Pour soy sauce and remaining 1 tbsp sesame oil around pan edges. Return chicken and eggs, toss everything 1 min."], baby:"Plain rice and scrambled egg bits.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 17, name: "Beef & Broccoli Over Rice", time: "25 min", protein: "3 lbs sirloin", emoji: "\uD83E\uDD66", tags: ["beef", "rice"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"brown sugar",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Slice beef into thin strips against the grain. Toss with 2 tbsp cornstarch in a bowl until coated.","In a small bowl whisk: soy sauce, brown sugar, minced garlic, grated ginger, and 1/2 cup water.","Cut broccoli into bite-sized florets.","Heat 2 tbsp sesame oil in a large skillet or wok over high heat until just smoking.","Add beef in a single layer, sear undisturbed 2 min, then stir 1 min. Transfer to a plate.","Add broccoli to same pan, stir-fry 4 min until bright green and starting to char slightly.","Pour in sauce, return beef. Simmer 2 min until sauce thickens and coats everything glossy. Serve over rice."], baby:"Soft broccoli florets with rice.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 18, name: "Turkey Burgers & Sweet Potato Fries", time: "30 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF54", tags: ["turkey", "potato"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"burger buns",qty:"8",aisle:"Grains"},{item:"sweet potatoes",qty:"3 large",aisle:"Produce"},{item:"cheese slices",qty:"8",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"tomato",qty:"2",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"}], steps:["Preheat oven to 425F. Cut sweet potatoes into 1/2-inch fries. Toss with 3 tbsp olive oil, 1 tsp salt, 1 tsp paprika on a sheet pan. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Spread fries in a single layer (don't overcrowd or they'll steam). Bake 20 min, flipping halfway.","Meanwhile, in a large bowl combine turkey, garlic powder, 1 tsp salt, 1/2 tsp pepper. Mix gently (don't overwork).","Form into 6-8 patties, about 3/4-inch thick. Press a thumbprint in the center of each (prevents puffing).","Heat a large skillet over medium-high heat with 1 tbsp olive oil. Cook burgers 5 min per side — don't press down or juices escape.","In the last minute, top each burger with a cheese slice. Cover with lid or foil to melt.","Toast buns cut-side down in a dry skillet or toaster, 1-2 min until golden.","Assemble: bottom bun, lettuce leaf, burger with cheese, tomato slice, top bun. Serve with fries."], baby:"Soft sweet potato piece, crumbled plain burger.", quick:"Short on time? Use skip the oven — stir the cheese in on the stovetop." },
  { id: 19, name: "Chicken Tortilla Soup Bowls", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF5C", tags: ["chicken", "tortilla"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"chicken broth",qty:"6 cups",aisle:"Canned"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 bag (12 oz)",aisle:"Frozen"},{item:"tortilla chips",qty:"1 bag (13 oz)",aisle:"Grains"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"taco seasoning",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Dice chicken into 1/2-inch cubes.","Heat 2 tbsp olive oil in a large pot or Dutch oven over medium-high heat.","Add chicken and minced garlic. Cook 6 min, stirring, until chicken turns golden on the outside.","Pour in chicken broth, diced tomatoes with juice, drained beans, frozen corn (no need to thaw), and taco seasoning. Stir well.","Bring to a boil, then reduce to low. Simmer uncovered 15 min to let flavors meld and soup slightly reduce.","While that simmers, taste and adjust salt (taco seasoning varies).","Crush a handful of tortilla chips into the bottom of each bowl. Ladle hot soup over chips.","Top with shredded cheese, dollop of sour cream, and more crushed chips."], baby:"Small chicken pieces with soft beans, skip chips." },
  { id: 20, name: "Beef Pasta Skillet", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5D", tags: ["beef", "pasta"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"penne pasta",qty:"1 lb",aisle:"Grains"},{item:"marinara sauce",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (9-11 min for al dente). Reserve 1/2 cup pasta water, drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Meanwhile, heat 2 tbsp olive oil in a large deep skillet over medium-high heat.","Add beef and minced garlic. Break up beef with a wooden spoon, cook 8 min until browned. Drain excess fat.","Add italian seasoning, 1 tsp salt, 1/2 tsp pepper, and marinara. Bring to a simmer on medium-low.","Simmer 5 min to blend flavors.","Add cooked pasta to the skillet, toss to coat. Add a splash of pasta water if too thick.","Top evenly with shredded mozzarella. Cover with lid 2 min until cheese melts.","Sprinkle parmesan over top. Serve straight from skillet."], baby:"Plain pasta with a little sauce, skip cheese if melted." },
  { id: 21, name: "BBQ Chicken Wraps", time: "20 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF2F", tags: ["chicken", "tortilla", "quick"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"bbq sauce",qty:"1 bottle (18 oz)",aisle:"Pantry"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"ranch dressing",qty:"1 cup",aisle:"Dairy"},{item:"corn",qty:"1 bag (12 oz)",aisle:"Frozen"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Dice chicken into 1/2-inch cubes. Season with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder.","Heat 2 tbsp olive oil in a large skillet over medium-high heat. Add chicken in a single layer.","Cook 8 min, stirring every 2 min, until cooked through (165F internal) and slightly charred.","Reduce heat to low, pour in BBQ sauce. Toss to coat, simmer 2 min until sauce thickens slightly.","Microwave corn per bag (3-4 min) or heat in a small pan.","Warm tortillas in microwave (wrap stack in damp paper towel, 30 sec) or dry skillet 15 sec per side.","Assemble wrap: tortilla, layer of cheese, shredded lettuce, BBQ chicken, corn, drizzle of ranch.","Fold sides in, roll tightly from bottom. Cut in half on a diagonal."], baby:"Plain chicken pieces and corn, no sauce.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 22, name: "Steak & Cheese Rice Bowls", time: "30 min", protein: "3 lbs steak", emoji: "\uD83E\uDDC0", tags: ["steak", "rice"], ingredients: [{item:"flank steak",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"soy sauce",qty:"3 tbsp",aisle:"Pantry"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Slice steak into thin strips against the grain. Season with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder.","Slice bell peppers into thin strips.","Heat 2 tbsp olive oil in a large skillet over high heat until shimmering. Add steak in a single layer.","Sear 2-3 min without stirring, then flip and cook 1 min. Transfer to a plate.","Reduce heat to medium-high, add 1 tbsp oil. Cook peppers and minced garlic 4 min until peppers soften.","Return steak to pan, pour in soy sauce and 2 tbsp butter. Toss 1 min until glossy.","Build bowls: rice, steak/peppers, top with shredded cheese and a pat of butter to melt."], baby:"Soft rice with melted cheese, tiny steak bits.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 23, name: "Turkey Chili with Cornbread", time: "35 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF36", tags: ["turkey", "bread"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"cornbread mix",qty:"2 boxes (8.5 oz each) es",aisle:"Grains"},{item:"kidney beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"chili seasoning packet",qty:"2 packets (1.25 oz each)",aisle:"Pantry"},{item:"chili powder",qty:"3 tbsp",aisle:"Pantry",optional:true},{item:"cumin",qty:"2 tsp",aisle:"Pantry",optional:true},{item:"paprika",qty:"1 tsp",aisle:"Pantry",optional:true},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry",optional:true},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"bell peppers",qty:"1",aisle:"Produce"}], steps:["Preheat oven per cornbread mix (usually 400F). Mix cornbread batter per box, pour into a greased 9x9 pan. Bake per package (usually 20-25 min until golden and a toothpick comes out clean). The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Meanwhile, heat 2 tbsp olive oil in a large pot or Dutch oven over medium-high heat.","Add turkey and minced garlic. Break up with a spoon, cook 8 min until no pink remains (165F).","Dice bell pepper, add to pot and cook 3 min until starting to soften.","Add drained kidney beans, drained black beans, diced tomatoes with juice, tomato sauce, both chili seasoning packets, and 1 tsp salt. (Or skip the packets and use 3 tbsp chili powder + 2 tsp cumin + 1 tsp paprika + 1 tsp garlic powder + 1 tsp salt — same flavor.)","Bring to a simmer, reduce heat to low. Simmer 15 min uncovered, stirring occasionally, until thickened.","While that simmers, taste and adjust salt.","Serve chili in bowls with warm cornbread on the side. Optional toppings: shredded cheese, sour cream."], baby:"Crumble cornbread, mash beans.", quick:"Short on time? simmer just 10 min — it's done when everything's hot and skip the side and serve with bread." },
  { id: 24, name: "Chicken Parmesan & Spaghetti", time: "25 min", protein: "3 lbs chicken cutlets", emoji: "\uD83C\uDF5D", tags: ["chicken", "pasta"], ingredients: [{item:"chicken cutlets",qty:"3 lbs",aisle:"Proteins"},{item:"spaghetti",qty:"1 lb",aisle:"Grains"},{item:"marinara sauce",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"mozzarella",qty:"2 cups shredded",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"breadcrumbs",qty:"1.5 cups",aisle:"Grains"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"olive oil",qty:"1/2 cup",aisle:"Pantry"}], steps:["Preheat oven to 425F. Bring a large pot of heavily salted water to a boil for pasta. The oven takes ~7 min to preheat — start prepping while it heats up.","Set up a breading station: one bowl with 3 beaten eggs, another bowl with breadcrumbs mixed with 1/2 cup parmesan and 1 tsp garlic powder.","Pat cutlets dry, season lightly with salt and pepper.","Dip each cutlet in egg (let excess drip off), then press firmly into breadcrumbs, coating both sides.","Heat 1/4 cup olive oil in a large skillet over medium heat. Pan-fry cutlets in 2 batches, 3 min per side, until golden brown, adding the remaining oil for the second batch. Drain on paper towels.","Cook pasta per package (9-11 min).","Arrange cutlets on a sheet pan. Spoon marinara over each, top generously with mozzarella and the remaining parmesan.","Bake 8 min until cheese is melted and bubbly. Drain pasta, toss with remaining marinara. Plate pasta with chicken on top."], baby:"Plain pasta, small crumbs of chicken (no crust).", quick:"Short on time? Use skip the breading and pan-sear plain (saves ~10 min)." },
  { id: 25, name: "Egg & Cheese Breakfast Burritos", time: "20 min", protein: "14 eggs", emoji: "\uD83C\uDF2F", tags: ["eggs", "tortilla", "quick"], ingredients: [{item:"eggs",qty:"14",aisle:"Dairy"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"potatoes",qty:"3",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Dice potatoes into 1/4-inch cubes (small = fast cooking).","Heat 2 tbsp olive oil in a large skillet over medium heat. Add potatoes, sprinkle with 1 tsp salt.","Cover and cook 10 min, stirring every 3 min, until fork-tender and golden.","Dice bell peppers, add to potatoes. Cook uncovered 3 min until peppers soften.","Transfer potato mixture to a plate. Reduce heat to medium-low.","Melt 3 tbsp butter in the same pan. Crack eggs in, scramble gently with a spatula 3-4 min until just set (still slightly glossy).","Warm tortillas in microwave (wrap stack in damp paper towel, 30 sec) or dry skillet 15 sec per side.","Assemble burritos: cheese on tortilla (helps glue), eggs, potato mix, salsa. Fold sides in, roll tightly from bottom."], baby:"Plain scrambled eggs with cheese." },
  { id: 26, name: "Chicken Rice Casserole", time: "35 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD58", tags: ["chicken", "rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"cream of chicken soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"chicken broth",qty:"2 cups",aisle:"Canned"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"frozen peas and carrots",qty:"2 cups",aisle:"Frozen"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Preheat oven to 375F. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Dice chicken into 1/2-inch cubes.","In a 9x13 baking dish, stir together: uncooked rice, cream of chicken soup, broth, frozen veggies (no need to thaw), chicken, garlic powder, 1 tsp salt, 1/2 tsp pepper.","Dot surface evenly with butter pieces. Cover tightly with foil.","Bake covered 25 min — don't peek (this steams the rice).","Remove foil, sprinkle cheese evenly over top. Bake 5 min uncovered until cheese melts and edges bubble.","Let rest 5 min — this lets the rice finish absorbing moisture.","Fluff gently with a fork before serving."], baby:"Soft rice with mashed veggies and chicken pieces.", quick:"Short on time? assemble with no-cook layers and broil 5 min instead of a full bake." },
  { id: 27, name: "Ground Beef Tacos", time: "20 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF2E", tags: ["beef", "tortilla", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"taco shells",qty:"16",aisle:"Grains"},{item:"taco seasoning",qty:"2 packets",aisle:"Pantry"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"tomato",qty:"2",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"}], steps:["Heat a large skillet over medium-high heat. Add beef, break up with wooden spoon.","Cook 8 min until browned, stirring occasionally to crumble evenly. Drain excess fat.","Sprinkle taco seasoning over beef, add 1/2 cup water. Reduce heat to medium-low, simmer 5 min until sauce thickens and coats beef.","Meanwhile, warm taco shells per package (usually 5 min in 350F oven — makes them crispier than package says).","Shred lettuce thin. Dice tomatoes into 1/4-inch cubes.","Set up a taco bar: beef, cheese, lettuce, tomato, sour cream, salsa.","Build tacos: shell, beef, cheese (put on while hot so it melts), lettuce, tomato, sour cream, salsa."], baby:"Crumbled beef with shredded cheese, soft tomato." },
  { id: 28, name: "Chicken Pesto Pasta", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF3F", tags: ["chicken", "pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"penne pasta",qty:"1 lb",aisle:"Grains"},{item:"pesto",qty:"1 jar (6 oz)",aisle:"Canned"},{item:"cherry tomatoes",qty:"2 pints",aisle:"Produce"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"spinach",qty:"4 oz",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (9-11 min for al dente). Reserve 1/2 cup pasta water, drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Dice chicken into 1/2-inch cubes. Season with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder.","Heat 3 tbsp olive oil in a large skillet over medium-high heat. Add chicken in a single layer.","Cook 8 min, stirring every 2 min, until golden and 165F internal.","Halve cherry tomatoes. Add to pan with minced garlic, cook 3 min until tomatoes start to burst.","Turn heat off. Add drained pasta, pesto, and spinach to the skillet.","Toss everything together, splashing in pasta water 1 tbsp at a time until creamy (residual heat wilts the spinach).","Top with parmesan. Serve warm."], baby:"Plain pasta pieces with small chicken bits." },
  { id: 29, name: "Steak Tips, Rice & Corn", time: "30 min", protein: "3 lbs steak tips", emoji: "\uD83C\uDF3D", tags: ["steak", "rice"], ingredients: [{item:"steak tips (sirloin)",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"corn",qty:"1 bag frozen",aisle:"Frozen"},{item:"soy sauce",qty:"1/4 cup",aisle:"Pantry"},{item:"balsamic vinegar",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Cut steak tips into 1-inch chunks if not already. In a bowl, toss with soy sauce and balsamic vinegar. Let marinate while rice cooks (minimum 10 min).","Pat steak pieces dry (keep the marinade for later) — dry meat = better sear.","Heat 2 tbsp olive oil in a large skillet over high heat until just smoking.","Add steak tips in a single layer, don't crowd. Sear undisturbed 3 min, then toss and cook 2 more min.","Add minced garlic, toss 1 min until fragrant. Remove to a plate.","In the same pan, melt 2 tbsp butter, add frozen corn. Cook 4 min over medium heat until heated through.","Plate: rice, steak tips, corn. Drizzle pan juices over everything."], baby:"Soft corn kernels and rice, tiny steak bits.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 30, name: "Turkey Sloppy Joes & Fries", time: "25 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF5F", tags: ["turkey", "bread"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"burger buns",qty:"8",aisle:"Grains"},{item:"frozen fries",qty:"2 bags (32 oz each)",aisle:"Frozen"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"brown sugar",qty:"3 tbsp",aisle:"Pantry"},{item:"soy sauce",qty:"2 tbsp",aisle:"Pantry"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"garlic",qty:"2 cloves",aisle:"Produce"}], steps:["Preheat oven per fries package (usually 425F). Bake fries per package instructions, flipping halfway. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Dice bell pepper into small pieces.","Heat a large skillet over medium-high heat. Add turkey, pepper, and minced garlic. Break up turkey with spoon.","Cook 8 min until turkey is no longer pink and peppers soften.","Reduce heat to medium. Add tomato sauce, ketchup, brown sugar, soy sauce, 1 tsp salt, 1/2 tsp pepper. Stir to combine.","Simmer 10 min over medium-low, stirring occasionally, until sauce thickens and clings to the meat.","While that simmers, toast buns cut-side down in a dry skillet or toaster, 1-2 min until golden.","Spoon generous portion onto bottom bun, top with other half. Serve with fries."], baby:"Soft bun pieces with a little plain turkey." },
  { id: 31, name: "Chicken Teriyaki Rice Bowls", time: "25 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDF5A", tags: ["chicken", "rice"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"teriyaki sauce",qty:"1 bottle (15 oz)",aisle:"Pantry"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"sesame seeds",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Dice chicken into 1/2-inch cubes.","Heat 2 tbsp sesame oil in a large skillet over medium-high heat.","Add chicken, spread in single layer. Cook 4 min without stirring to get golden crust, then stir and cook 4 more min until 165F internal.","Add minced garlic, stir 1 min until fragrant.","Pour in teriyaki sauce, reduce heat to medium-low. Simmer 3 min until sauce thickens and glazes chicken.","Meanwhile, cut broccoli into florets and slice carrots thin. Steam in a covered pot with 1 inch water, 5 min until tender-crisp.","Build bowls: rice, veggies, chicken with extra sauce spooned over. Top with sesame seeds."], baby:"Plain rice with soft broccoli and carrot.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 32, name: "Beef Enchilada Bowls", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF36", tags: ["beef", "rice"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"enchilada sauce",qty:"2 cans (10 oz each)",aisle:"Canned"},{item:"black beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2.5 cups",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Dice bell peppers small.","Heat a large skillet over medium-high heat. Add beef, break up with spoon.","Cook 8 min until browned. Drain excess fat.","Add taco seasoning, stir to coat beef evenly.","Add peppers, cook 3 min until softened but still have some crunch.","Pour in enchilada sauce, reduce to medium-low. Simmer 5 min to meld flavors.","Heat drained beans in microwave 1 min. Build bowls: rice, beef mix, beans, generous cheese, dollop of sour cream."], baby:"Rice with soft beans and cheese.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 33, name: "Chicken & Corn Pasta", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF3D", tags: ["chicken", "pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bowtie pasta",qty:"1 lb",aisle:"Grains"},{item:"corn",qty:"2 cups frozen",aisle:"Frozen"},{item:"heavy cream",qty:"1.5 cups",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (9-11 min for al dente). Drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Dice chicken into 1/2-inch cubes. Season with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder.","Heat 2 tbsp olive oil in a large skillet over medium-high heat.","Cook chicken 8 min, stirring every 2 min, until golden and 165F internal.","Add minced garlic, stir 1 min until fragrant.","Pour in heavy cream and frozen corn (no need to thaw). Bring to a gentle simmer, 3 min until corn is heated through.","Reduce heat to low. Stir in parmesan and butter until melted and sauce is smooth.","Add pasta, toss until fully coated. Serve immediately — sauce thickens as it sits."], baby:"Plain pasta with corn and small chicken pieces." },
  { id: 34, name: "Steak & Potato Hash", time: "25 min", protein: "3 lbs steak", emoji: "\uD83E\uDD54", tags: ["steak", "potato"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"yukon potatoes",qty:"6",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"eggs",qty:"6",aisle:"Dairy"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"}], steps:["Dice potatoes into 1/4-inch cubes (small = fast cooking). Dice steak into 1/2-inch cubes. Dice bell pepper.","Heat 3 tbsp olive oil in a large cast iron or nonstick skillet over medium heat.","Add potatoes, sprinkle with 1 tsp salt. Cover and cook 12 min, stirring every 3 min, until fork-tender and golden on edges.","Push potatoes to one side. Add steak to empty side with peppers and minced garlic. Increase heat to medium-high.","Cook steak 6 min, stirring occasionally, until browned on outside but still juicy inside.","Season everything with paprika, 1/2 tsp salt, 1/4 tsp pepper. Mix together in the pan.","Use a spoon to make 6 wells in the hash. Crack 1 egg into each well. Season eggs with a pinch of salt.","Cover with lid, cook 3 min until whites are set but yolks are still runny. Top with butter pats. Serve straight from skillet."], baby:"Soft potato pieces and scrambled egg." },
  { id: 35, name: "Turkey Taco Pasta", time: "25 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF5D", tags: ["turkey", "pasta"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"rotini pasta",qty:"1 lb",aisle:"Grains"},{item:"taco seasoning",qty:"2 packets",aisle:"Pantry"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (9-11 min for al dente). Drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Dice bell pepper small.","Heat a large deep skillet over medium-high heat. Add turkey and bell pepper. Break up turkey with wooden spoon.","Cook 8 min until turkey is no longer pink.","Sprinkle taco seasoning over turkey, stir to coat.","Pour in diced tomatoes with juice, tomato sauce, and 1 cup water. Bring to a simmer.","Simmer 8 min on medium-low until slightly thickened.","While that simmers, add drained pasta to the skillet, toss to coat. Top with cheese, cover with lid 2 min until melted. Serve with dollop of sour cream."], baby:"Plain pasta with a little sauce and cheese." },
  { id: 36, name: "Chicken Sweet Potato Sheet Pan", time: "30 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDF60", tags: ["chicken", "potato"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"sweet potatoes",qty:"3 large",aisle:"Produce"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"chicken seasoning",qty:"1 bottle (3 oz) (poultry rub)",aisle:"Pantry"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry",optional:true},{item:"paprika",qty:"1 tsp",aisle:"Pantry",optional:true},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"honey",qty:"2 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 425F. Line a large sheet pan with parchment. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Cube sweet potatoes into 1-inch pieces. Toss on sheet pan with 3 tbsp olive oil, garlic powder, paprika, 1 tsp salt.","Roast 10 min.","Meanwhile, cut broccoli into florets. Pat chicken dry, season with 1 tsp salt and 1/2 tsp pepper.","Remove pan, push sweet potatoes to one side. Add chicken and broccoli to the other. Drizzle with remaining olive oil.","Whisk honey with 1 tbsp water, drizzle over chicken.","Return to oven, roast 18 min — chicken should be 165F internal, broccoli charred in spots.","Top chicken with butter pats, rest 3 min. Serve everything straight from the pan."], baby:"Mashed sweet potato and soft chicken pieces.", quick:"Short on time? frozen fries or microwave the potatoes (saves ~15 min)." },
  { id: 37, name: "Beef & Rice Stuffed Peppers", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF36", tags: ["beef", "rice"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"8 large",aisle:"Produce"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 400F. Cook rice per package (3/4 cup rice + 1.5 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Halve peppers lengthwise, remove seeds. Place cut-side up in a baking dish.","Heat a large skillet over medium-high heat. Add beef and minced garlic. Break up with spoon.","Cook 8 min until browned. Drain excess fat.","Add italian seasoning, 1 tsp salt, 1/2 tsp pepper, stir to coat.","In a large bowl, combine: cooked rice, beef, drained diced tomatoes, tomato sauce, and 1 cup of the cheese.","Spoon mixture into pepper halves, mounding slightly. Top with remaining cheese.","Cover with foil, bake 18 min. Uncover, bake 5 min until cheese bubbles and edges brown. Rest 3 min before serving."], baby:"Scoop soft filling and pepper piece.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 38, name: "Egg Veggie Scramble & Toast", time: "15 min", protein: "14 eggs", emoji: "\uD83C\uDF5E", tags: ["eggs", "bread", "quick"], ingredients: [{item:"eggs",qty:"14",aisle:"Dairy"},{item:"sourdough bread",qty:"1 loaf (1 loaf)",aisle:"Grains"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"spinach",qty:"4 oz",aisle:"Produce"},{item:"shredded cheddar",qty:"1.5 cups",aisle:"Dairy"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"garlic",qty:"2 cloves",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Dice bell peppers into 1/4-inch pieces.","Heat 2 tbsp olive oil in a large nonstick skillet over medium heat.","Add peppers and minced garlic, cook 5 min until peppers soften.","Add spinach handful at a time, stir 1 min until wilted.","Meanwhile, crack eggs into a bowl, add 2 tbsp milk or water and a pinch of salt. Whisk until uniform pale yellow.","Reduce heat to medium-low. Pour eggs over veggies. Let sit 20 seconds, then gently push from edges to center with spatula, making soft curds. Continue 3-4 min until just set but still glossy.","Sprinkle cheese over eggs, remove from heat (residual heat melts cheese).","Toast bread slices, butter them generously. Serve eggs alongside or on top of toast."], baby:"Plain scrambled egg pieces and soft toast strips." },
  { id: 39, name: "Chicken Burrito Bowls", time: "20 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD51", tags: ["chicken", "rice", "quick"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"black beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"corn",qty:"1 bag (12 oz)",aisle:"Frozen"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"lime",qty:"2",aisle:"Produce"},{item:"taco seasoning",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package, stirring in juice of 1 lime and 1 tbsp olive oil while cooking.","Dice chicken into 1/2-inch cubes. Toss in a bowl with taco seasoning and 2 tbsp water until coated.","Heat 2 tbsp olive oil in a large skillet over medium-high heat.","Cook chicken 8 min, stirring every 2 min, until 165F internal.","Meanwhile heat drained beans and frozen corn in separate small pans (3-4 min each).","Build bowls: lime rice on the bottom, then chicken, beans, corn.","Top with cheese, generous dollop of salsa, and sour cream.","Squeeze the second lime over everything right before eating."], baby:"Plain rice with soft beans and corn.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 40, name: "Beef & Green Bean Stir-Fry", time: "25 min", protein: "3 lbs sirloin", emoji: "\uD83E\uDD57", tags: ["beef", "rice"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"green beans",qty:"1.5 lbs",aisle:"Produce"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"sesame oil",qty:"3 tbsp",aisle:"Pantry"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Slice beef into thin strips against the grain. Toss with 2 tbsp cornstarch in a bowl until coated.","In a small bowl whisk: soy sauce, minced garlic, grated ginger, brown sugar, and 1/2 cup water.","Trim ends off green beans.","Heat 2 tbsp sesame oil in a large skillet or wok over high heat until just smoking.","Add beef in a single layer (do in 2 batches if needed). Sear 2 min undisturbed, then stir 1 min. Remove to a plate.","Add 1 tbsp oil, then green beans. Stir-fry 5 min until bright green and slightly blistered.","Pour in sauce, return beef. Toss 2 min until sauce thickens and coats everything glossy. Serve over rice."], baby:"Soft green beans and rice.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 41, name: "Chicken Bacon Ranch Wraps", time: "20 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF2F", tags: ["chicken", "tortilla", "quick"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"ranch dressing",qty:"1 cup",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"tomato",qty:"2",aisle:"Produce"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Heat a large skillet over medium heat. Add bacon strips (no oil needed).","Cook 8 min, flipping halfway, until crispy. Transfer to paper towels, let cool, then crumble.","Dice chicken into 1/2-inch cubes. Season with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder.","In the same skillet, add 2 tbsp olive oil, heat over medium-high.","Cook chicken 8 min, stirring every 2 min, until 165F internal.","Warm tortillas in microwave (wrap stack in damp paper towel, 30 sec) or dry skillet 15 sec per side.","Shred lettuce thin, dice tomatoes.","Build wraps: tortilla, ranch smeared down center, chicken, bacon, cheese, lettuce, tomato. Fold sides in, roll tightly from bottom."], baby:"Plain chicken pieces and cheese, no wrap.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 42, name: "Ground Turkey Sweet Potato Skillet", time: "25 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF60", tags: ["turkey", "potato"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"sweet potatoes",qty:"3 large",aisle:"Produce"},{item:"spinach",qty:"4 oz",aisle:"Produce"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"shredded cheddar",qty:"1.5 cups",aisle:"Dairy"}], steps:["Dice sweet potatoes into 1/4-inch cubes (small = fast cooking).","Heat 3 tbsp olive oil in a large cast iron or nonstick skillet over medium heat.","Add sweet potatoes, sprinkle with 1 tsp salt. Cover and cook 12 min, stirring every 3 min, until fork-tender and slightly caramelized.","Push potatoes to one side, increase heat to medium-high. Add turkey and minced garlic to empty side.","Break up turkey with spoon, cook 6 min until no pink remains (165F).","Dice bell pepper. Add to pan with spinach.","Stir everything together, cook 3 min until pepper softens and spinach wilts.","Season with paprika, 1/2 tsp salt, 1/4 tsp pepper. Top with cheese, cover 2 min until melted."], baby:"Soft sweet potato mashed with a little turkey." },
  { id: 43, name: "Beef & Cheese Quesadillas", time: "20 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDDC0", tags: ["beef", "tortilla", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"taco seasoning",qty:"2 packets",aisle:"Pantry"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Dice bell peppers small.","Heat a large skillet over medium-high heat. Add beef, break up with spoon.","Cook 8 min until browned. Drain excess fat.","Add taco seasoning, stir to coat. Add peppers, cook 4 min until softened.","Wipe out or use a second skillet. Heat over medium heat.","Assemble each quesadilla: tortilla, generous layer of cheese, spoonful of beef mix, more cheese (cheese on both sides glues it together), top with tortilla.","Cook in dry skillet 2 min per side until golden and crispy. Press down with spatula for even contact.","Rest 1 min on cutting board, then cut into wedges with a pizza cutter. Serve with sour cream and salsa."], baby:"Small cheese pieces and crumbled beef." },
  { id: 44, name: "Chicken Spinach Rice Bake", time: "35 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD58", tags: ["chicken", "rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"spinach",qty:"6 oz",aisle:"Produce"},{item:"cream of chicken soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"chicken broth",qty:"2 cups",aisle:"Canned"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Preheat oven to 375F. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Dice chicken into 1/2-inch cubes.","In a 9x13 baking dish, combine: uncooked rice, cream of chicken soup, broth, chicken, chopped spinach, garlic powder, 1 tsp salt, 1/2 tsp pepper. Stir well.","Dot top with butter pieces. Cover tightly with foil.","Bake covered 25 min — don't peek (this steams the rice).","Remove foil, sprinkle cheese evenly over top.","Bake 5 min uncovered until cheese melts and edges bubble.","Rest 5 min to let rice finish absorbing liquid. Fluff gently with a fork before serving."], baby:"Soft rice with a little cheese, small chicken pieces.", quick:"Short on time? assemble with no-cook layers and broil 5 min instead of a full bake." },
  { id: 45, name: "Steak Quesadillas", time: "20 min", protein: "3 lbs steak", emoji: "\uD83E\uDDC0", tags: ["steak", "tortilla", "quick"], ingredients: [{item:"flank steak",qty:"3 lbs",aisle:"Proteins"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"fajita seasoning",qty:"2 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"}], steps:["Pat steak dry with paper towels. Season both sides with fajita seasoning.","Slice bell peppers into thin strips.","Heat 2 tbsp olive oil in a large skillet over high heat until just smoking.","Add steak, sear 4 min per side (medium-rare). Transfer to cutting board, rest 5 min.","Add 1 tbsp oil to same pan, reduce heat to medium-high. Add peppers, cook 5 min until slightly charred but still crisp.","Slice steak thinly against the grain into strips.","Assemble each quesadilla: tortilla, layer of cheese, steak, peppers, more cheese, top tortilla.","Cook in dry skillet (wipe first) 2 min per side over medium heat until golden. Rest 1 min, cut into wedges. Serve with sour cream and salsa."], baby:"Small tortilla pieces with melted cheese." },
  { id: 46, name: "Turkey & Pea Pasta", time: "25 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF5D", tags: ["turkey", "pasta"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"rotini pasta",qty:"1 lb",aisle:"Grains"},{item:"frozen peas",qty:"2 cups",aisle:"Frozen"},{item:"heavy cream",qty:"1.5 cups",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (9-11 min for al dente). Drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Heat 2 tbsp olive oil in a large skillet over medium-high heat.","Add turkey and minced garlic, break up with spoon. Cook 8 min until no pink remains (165F).","Season with 1 tsp salt, 1/2 tsp pepper.","Reduce heat to medium. Pour in heavy cream and frozen peas (no need to thaw). Simmer 5 min, stirring occasionally, until sauce starts to thicken.","Turn heat to low. Stir in butter and parmesan until melted and sauce is smooth.","Add drained pasta, toss to coat. If too thick, splash in a bit of pasta water.","Taste, adjust salt. Serve immediately with extra parmesan."], baby:"Plain pasta with soft peas." },
  { id: 47, name: "Chicken Carrot Rice Bowls", time: "30 min", protein: "3 lbs chicken thighs", emoji: "\uD83E\uDD55", tags: ["chicken", "rice"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"carrots",qty:"5",aisle:"Produce"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"honey",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Peel and slice carrots thin on a diagonal (1/4-inch thick).","Dice chicken into 1/2-inch cubes. Season with 1/2 tsp salt.","Heat 2 tbsp sesame oil in a large skillet over medium-high heat.","Add chicken, spread in a single layer. Cook 4 min without stirring, then flip and cook 4 min more until 165F internal.","Add carrots and minced garlic. Toss, cook 4 min until carrots are tender-crisp.","In a small bowl whisk: soy sauce, honey, and 2 tbsp water. Pour over chicken, simmer 2 min until sauce thickens and glazes everything.","Serve over rice, sprinkle with sesame seeds."], baby:"Soft carrots and rice with plain chicken.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 48, name: "Beef Stroganoff Pasta", time: "20 min", protein: "3 lbs sirloin strips", emoji: "\uD83C\uDF5D", tags: ["beef", "pasta", "quick"], ingredients: [{item:"sirloin steak strips",qty:"3 lbs",aisle:"Proteins"},{item:"egg noodles",qty:"1 lb",aisle:"Grains"},{item:"mushrooms",qty:"12 oz",aisle:"Produce"},{item:"sour cream",qty:"1.5 cups",aisle:"Dairy"},{item:"beef broth",qty:"2 cups",aisle:"Canned"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"flour",qty:"3 tbsp",aisle:"Pantry"}], steps:["Bring a large pot of heavily salted water to a boil. Cook egg noodles per package (usually 7-8 min). Drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Slice mushrooms into 1/4-inch thick pieces.","Heat 2 tbsp butter in a large skillet over high heat until foaming subsides.","Add beef strips in a single layer, sear 3 min without stirring, then flip and cook 1 min more. Transfer to a plate.","Reduce heat to medium. Add 2 tbsp butter, mushrooms, and minced garlic. Cook 5 min until mushrooms release liquid and brown.","Sprinkle flour over mushrooms, stir 1 min to cook out raw taste.","Slowly whisk in beef broth, bring to a simmer, cook 5 min until thickened.","Turn off heat. Stir in sour cream (off heat prevents curdling) and return beef. Add 1 tsp salt. Toss with noodles and serve immediately."], baby:"Plain noodles with a little sour cream." },
  { id: 49, name: "Turkey Corn Quesadillas", time: "20 min", protein: "3 lbs ground turkey", emoji: "\uD83E\uDDC0", tags: ["turkey", "tortilla", "quick"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"corn",qty:"2 cups frozen",aisle:"Frozen"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"taco seasoning",qty:"2 packets",aisle:"Pantry"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Dice bell pepper small.","Heat a large skillet over medium-high heat. Add turkey, break up with spoon.","Cook 8 min until no pink remains (165F).","Add taco seasoning, stir to coat. Add bell pepper and frozen corn (no need to thaw), cook 4 min until pepper softens and corn is heated through.","Wipe skillet or use a second one. Heat over medium heat.","Assemble each quesadilla: tortilla, layer of cheese, spoonful of turkey-corn mix, more cheese (cheese on both sides glues it), top with tortilla.","Cook in dry skillet 2 min per side until golden brown and crispy. Press down with spatula for even contact.","Rest 1 min on cutting board, cut into wedges with a pizza cutter. Serve with sour cream."], baby:"Small cheese pieces and soft corn." },
  { id: 50, name: "Chicken Pot Pie Bowls", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD58", tags: ["chicken", "bread"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"refrigerated biscuits",qty:"2 cans (16 oz each)",aisle:"Dairy"},{item:"frozen peas and carrots",qty:"2 cups",aisle:"Frozen"},{item:"cream of chicken soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"}], steps:["Preheat oven and bake biscuits per package instructions (usually 375F for 12-15 min until golden). The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Dice chicken into 1/2-inch cubes. Season with 1 tsp salt, 1/2 tsp pepper.","Heat 3 tbsp butter in a large pot or Dutch oven over medium-high heat.","Add chicken, cook 8 min stirring occasionally until golden and 165F internal.","Reduce heat to medium. Add cream of chicken soup, broth, milk, garlic powder, and frozen veggies (no need to thaw).","Stir everything together, bring to a gentle simmer.","Simmer 8 min, stirring occasionally, until sauce thickens slightly and veggies are tender.","While that simmers, ladle into bowls, top each with a warm biscuit (or split biscuit over top). Serve immediately."], baby:"Soft biscuit pieces with veggies and chicken.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },
  { id: 51, name: "Lemon Herb Chicken & Roasted Potatoes", time: "30 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDF4B", tags: ["chicken", "potato"], ingredients: [{item:"chicken thighs bone-in",qty:"3 lbs",aisle:"Proteins"},{item:"baby potatoes",qty:"20",aisle:"Produce"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"garlic",qty:"6 cloves",aisle:"Produce"},{item:"rosemary",qty:"2 sprigs",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"green beans",qty:"1 lb",aisle:"Produce"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Preheat oven to 425F. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Halve baby potatoes. On a large sheet pan, toss potatoes with 3 tbsp olive oil, minced garlic, torn rosemary leaves, 1 tsp salt, 1/2 tsp pepper.","Pat chicken thighs dry, season both sides with 1 tsp salt, 1/2 tsp pepper. Place on top of potatoes, skin-side up.","Squeeze juice of 2 lemons over chicken, tuck the squeezed lemon halves onto the pan.","Roast 22 min — chicken should be mostly cooked, potatoes starting to crisp.","Trim green beans. Add them to the pan, tossing with any oil. Roast 8 more min.","Chicken should be 165F internal and skin crispy. Potatoes fork-tender.","Dot green beans with butter, toss. Serve everything straight from the pan."], baby:"Soft potato pieces and plain chicken shreds.", quick:"Short on time? frozen fries or microwave the potatoes (saves ~15 min)." },
  { id: 52, name: "Shepherd's Pie", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD58", tags: ["beef", "potato"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"potatoes",qty:"9",aisle:"Produce"},{item:"frozen peas and carrots",qty:"2 cups",aisle:"Frozen"},{item:"beef broth",qty:"1 cup",aisle:"Canned"},{item:"butter",qty:"1 stick",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"1.5 cups",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"flour",qty:"2 tbsp",aisle:"Pantry"}], steps:["Peel and quarter potatoes. Place in a large pot, cover with cold water plus 1 tbsp salt. Bring to a boil, then simmer 15 min until fork-tender. While potatoes boil, move on to the next step.","Meanwhile, heat a large skillet over medium-high heat. Add beef and minced garlic. Cook 8 min until browned, breaking up with spoon. Drain excess fat.","Sprinkle flour over beef, stir 1 min to cook out raw taste.","Add broth and frozen veggies (no need to thaw). Simmer 5 min until thickened. Season with 1 tsp salt, 1/2 tsp pepper.","Drain potatoes, return to pot. Add butter, milk, 1 tsp salt. Mash until smooth.","Transfer beef mixture to a 9x13 baking dish, spread evenly.","Top with mashed potatoes, spreading to cover beef completely. Sprinkle cheese over top.","Broil 4 min on high rack until cheese bubbles and potatoes golden in spots. Rest 5 min before serving."], baby:"Plain mashed potato with soft veggies.", quick:"Short on time? Use microwave the potatoes 8 min instead of boiling and instant mashed potatoes (saves ~15 min)." },
  { id: 53, name: "Baked Ziti", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5D", tags: ["beef", "pasta"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"ziti pasta",qty:"1 lb",aisle:"Grains"},{item:"marinara sauce",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"ricotta",qty:"15 oz",aisle:"Dairy"},{item:"mozzarella",qty:"2 cups shredded",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 400F. Bring a large pot of heavily salted water to a boil. Cook pasta per package 2 min less than directions (it finishes in the oven). Drain. The oven takes ~7 min to preheat — start prepping while it heats up.","Heat a large skillet over medium-high heat. Add beef and minced garlic. Break up with spoon, cook 8 min until browned. Drain excess fat.","Add marinara sauce and italian seasoning, simmer 3 min.","In a large bowl, combine cooked pasta with beef sauce. Stir in ricotta until distributed (some streaks are fine).","Transfer half the mixture to a 9x13 baking dish. Top with half the mozzarella.","Add remaining pasta mixture, top with remaining mozzarella and all the parmesan.","Bake uncovered 18 min until cheese is bubbling and golden in spots.","Rest 5 min before serving — this lets it set so slices hold their shape."], baby:"Plain pasta with a little cheese.", quick:"Short on time? assemble with no-cook layers and broil 5 min instead of a full bake." },
  { id: 54, name: "Pancakes, Eggs & Bacon", time: "20 min", protein: "12 eggs + bacon", emoji: "\uD83E\uDD5E", tags: ["eggs", "bread", "quick"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"16 slices",aisle:"Proteins"},{item:"pancake mix",qty:"1 box (32 oz)",aisle:"Grains"},{item:"milk",qty:"2 cups",aisle:"Dairy"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"syrup",qty:"1 bottle (12 oz)",aisle:"Pantry"},{item:"berries",qty:"1 pint",aisle:"Produce"},{item:"vanilla",qty:"1 tsp",aisle:"Pantry"}], steps:["Preheat oven to 200F (for keeping pancakes warm). The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","In a large bowl, whisk pancake mix with milk and vanilla per package directions until just combined (some lumps are fine — overmixing = tough pancakes).","Heat a large skillet or griddle over medium heat. Add bacon, cook 8 min flipping halfway until crispy. Transfer to a plate, keep warm in oven.","Lightly grease griddle with butter. Pour 1/4 cup batter per pancake (cook 3-4 at a time).","Cook 2-3 min per side — flip when bubbles form on top and edges look set. Transfer to oven with bacon.","Whisk eggs in a bowl with a pinch of salt. Melt butter in a clean pan over medium-low heat.","Pour in eggs, gently push from edges to center with spatula to make soft curds. Cook 3-4 min until just set.","Plate: stack of pancakes, eggs, bacon, and berries. Pass syrup at the table."], baby:"Small pancake pieces, soft scrambled eggs, berries cut small." },
  { id: 55, name: "Honey Garlic Chicken & Rice", time: "25 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDF6F", tags: ["chicken", "rice"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"honey",qty:"1/2 cup",aisle:"Pantry"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"garlic",qty:"6 cloves",aisle:"Produce"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Dice chicken into 1/2-inch cubes. Season with 1/2 tsp salt.","Heat 3 tbsp butter in a large skillet over medium-high heat until foamy.","Add chicken, spread in a single layer. Cook 4 min without stirring, then flip and cook 4 min more until golden and 165F internal.","In a small bowl whisk: honey, soy sauce, minced garlic, cornstarch, and 1/2 cup water until smooth.","Pour sauce over chicken, stir constantly 3 min until sauce thickens and glazes chicken beautifully.","Meanwhile, cut broccoli into florets. Steam in a covered pot with 1 inch water, 5 min until tender-crisp.","Serve chicken over rice with broccoli, spooning extra sauce from pan over everything."], baby:"Plain rice with soft broccoli, tiny chicken bits rinsed.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 56, name: "Classic Lasagna", time: "40 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5D", tags: ["beef", "pasta"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"lasagna noodles (no-boil)",qty:"1 box (9 oz)",aisle:"Grains"},{item:"marinara sauce",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"ricotta",qty:"15 oz",aisle:"Dairy"},{item:"mozzarella",qty:"3 cups shredded",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Preheat oven to 400F. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Heat a large skillet over medium-high heat. Add beef and minced garlic. Break up with spoon, cook 8 min until browned. Drain excess fat.","Stir marinara into beef, simmer 3 min.","In a medium bowl, whisk ricotta with 2 eggs and 1/2 cup of the parmesan. Season with 1 tsp salt.","In a 9x13 baking dish: 1 cup meat sauce on the bottom, layer of noodles (break to fit), half the ricotta mix spread over noodles, layer of mozzarella, more meat sauce.","Repeat: noodles, remaining ricotta, mozzarella, sauce. Top with a final layer of noodles and remaining sauce.","Sprinkle rest of mozzarella and parmesan on top. Cover tightly with foil (spray foil with oil to prevent cheese sticking).","Bake covered 25 min, then uncover and bake 5 min until bubbly and golden. Rest 10 min before cutting (important — otherwise it slides apart)."], baby:"Small soft noodle piece with cheese.", quick:"Short on time? assemble with no-cook layers and broil 5 min instead of a full bake." },
  { id: 57, name: "Korean Ground Beef Bowls", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5A", tags: ["beef", "rice"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/3 cup",aisle:"Pantry"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"sesame seeds",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Heat a large skillet over medium-high heat. Add beef, break up with spoon.","Cook 8 min until browned. Drain excess fat.","Add minced garlic and grated ginger, stir 1 min until fragrant.","In a small bowl whisk: soy sauce, brown sugar, sesame oil, and 2 tbsp water.","Pour over beef, reduce heat to medium-low. Simmer 3 min, stirring, until sauce thickens and coats beef.","Meanwhile, cut broccoli into florets. Steam in a covered pot with 1 inch water, 5 min until bright green and tender-crisp.","Build bowls: rice, beef, broccoli. Sprinkle generously with sesame seeds."], baby:"Plain rice with soft broccoli.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 58, name: "Turkey Meatloaf & Mashed Potatoes", time: "40 min", protein: "3 lbs ground turkey", emoji: "\uD83E\uDD58", tags: ["turkey", "potato"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"potatoes",qty:"9",aisle:"Produce"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"butter",qty:"1 stick",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic powder",qty:"1 tbsp",aisle:"Pantry"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Preheat oven to 425F. Peel and quarter potatoes, place in a large pot, cover with cold water plus 1 tbsp salt. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","In a large bowl, combine turkey, breadcrumbs, 2 lightly beaten eggs, garlic powder, 1 tsp salt, 1/2 tsp pepper, and 1/4 cup ketchup. Mix gently just until combined.","Shape mixture into a loaf on a parchment-lined sheet pan (free-form, about 9x5 inches, 2 inches tall).","Spread remaining ketchup over the top and sides.","Bake 25 min until internal temp hits 165F and top is glazed.","Meanwhile, bring potato pot to a boil, simmer 15 min until fork-tender.","While that simmers, trim green beans, steam in a covered pot with 1 inch water, 5 min until tender-crisp.","Drain potatoes, return to pot. Mash with butter, milk, 1 tsp salt. Rest meatloaf 5 min, slice thick. Plate with potatoes and green beans."], baby:"Mashed potato and soft crumbled meatloaf.", quick:"Short on time? Use microwave the potatoes 8 min instead of boiling." },
  { id: 59, name: "Chicken Noodle Soup", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF5C", tags: ["chicken", "pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"egg noodles",qty:"12 oz",aisle:"Grains"},{item:"chicken broth",qty:"10 cups",aisle:"Canned"},{item:"carrots",qty:"4",aisle:"Produce"},{item:"celery",qty:"4 stalks",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"parsley",qty:"small bunch",aisle:"Produce"},{item:"bay leaves",qty:"2",aisle:"Pantry"}], steps:["Peel carrots and slice into 1/4-inch coins. Slice celery thin.","Melt 3 tbsp butter in a large pot or Dutch oven over medium heat.","Add carrots, celery, and minced garlic. Cook 5 min, stirring, until softened but not browned.","Add whole chicken breasts (they'll shred later), broth, bay leaves, 1 tsp salt, 1/2 tsp pepper.","Bring to a boil, then reduce to low. Simmer 15 min until chicken is cooked through (165F internal).","While that simmers, remove chicken to a plate, shred with 2 forks.","Increase heat to medium. Add egg noodles, cook 8 min until tender.","Return shredded chicken to pot. Remove bay leaves. Taste and adjust salt. Top each bowl with chopped parsley."], baby:"Soft noodles with tiny chicken and carrots.", quick:"Short on time? simmer just 10 min — it's done when everything's hot." },
  { id: 60, name: "Steak & Pasta Plate", time: "25 min", protein: "3 lbs steak", emoji: "\uD83C\uDF5D", tags: ["steak", "pasta"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"penne pasta",qty:"1 lb",aisle:"Grains"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"spinach",qty:"4 oz",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (9-11 min for al dente). Reserve 1/2 cup pasta water, drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Pat steak dry with paper towels. Season generously with steak seasoning on both sides (1-2 tsp per lb). (No seasoning blend? Use 2 tsp garlic powder + 2 tsp paprika + 1 tsp salt + 1/2 tsp pepper.)","Heat 3 tbsp olive oil in a large cast iron skillet over high heat until just smoking.","Add steak, don't move it. Sear 4 min, flip, cook 4 more min (medium-rare). Transfer to cutting board, rest 5 min, then slice thinly against the grain.","In the same pan, reduce heat to medium. Melt 6 tbsp butter with minced garlic, stir 1 min until fragrant.","Halve cherry tomatoes, add to pan. Cook 3 min until tomatoes soften and start to burst.","Turn heat to low. Add drained pasta, spinach, and parmesan to the pan. Toss together, splashing in pasta water as needed until silky.","Plate pasta, top with sliced steak. Drizzle any resting juices from the cutting board over everything."], baby:"Plain pasta with a little butter and small tomato pieces." },

  // ===== QUICK 15-MIN MEALS (61-70) =====
  { id: 61, name: "15-Min Garlic Butter Chicken Bites", time: "15 min", protein: "3 lbs chicken tenders", emoji: "\uD83C\uDF57", tags: ["chicken", "rice", "quick"], ingredients: [{item:"chicken tenders",qty:"3 lbs",aisle:"Proteins"},{item:"white rice (microwave)",qty:"4 pouches",aisle:"Grains"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"lemon",qty:"1",aisle:"Produce"},{item:"frozen broccoli",qty:"1 bag (12 oz)",aisle:"Frozen"},{item:"parsley",qty:"small bunch",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Microwave rice pouches per package (usually 90 seconds each). Pop these in while you start step 2 — only 90 sec each.","Cut chicken tenders in half crosswise for faster cooking. Pat dry, season with 1 tsp salt, 1/2 tsp pepper.","Heat 2 tbsp olive oil in a large skillet over medium-high heat until shimmering.","Add chicken in a single layer, don't crowd. Sear 3 min without moving, then flip and cook 3 min more until golden and 165F internal.","Microwave frozen broccoli per bag (usually 4 min).","Reduce heat to medium-low. Push chicken to one side, add butter and minced garlic to empty space. Stir 1 min until fragrant.","Squeeze juice of 1 lemon into pan, toss chicken in the garlic butter sauce.","Serve over rice with broccoli, top with chopped parsley."], baby:"Plain rice and soft broccoli florets, tiny chicken pieces." },
  { id: 62, name: "Quick Egg & Cheese Toast Stacks", time: "20 min", protein: "14 eggs", emoji: "\uD83C\uDF5E", tags: ["eggs", "bread", "quick"], ingredients: [{item:"eggs",qty:"14",aisle:"Dairy"},{item:"english muffins",qty:"8",aisle:"Grains"},{item:"cheese slices",qty:"10",aisle:"Dairy"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"avocado",qty:"2",aisle:"Produce"}], steps:["Heat a large skillet over medium heat. Add bacon strips, cook 6 min flipping halfway until crispy. Transfer to paper towels.","Meanwhile, toast english muffins (split them first, cut-side up, in toaster or under broiler 2 min).","Butter muffins generously while hot so butter melts in.","Wipe the bacon pan, reduce to medium-low. Melt 2 tbsp butter.","Whisk eggs with a pinch of salt, pour into pan. Stir gently with spatula from edges to center, 3 min until just set but still slightly glossy.","Slice avocado.","Build stacks: bottom muffin, cheese slice, eggs, 2 bacon strips, avocado slices, top muffin.","Serve immediately while everything's hot."], baby:"Plain scrambled egg pieces and soft muffin." },
  { id: 63, name: "15-Min Beef & Rice Bowls", time: "15 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5A", tags: ["beef", "rice", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice (microwave)",qty:"4 pouches",aisle:"Grains"},{item:"frozen stir-fry veggies",qty:"1 bag (16 oz)",aisle:"Frozen"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy"}], steps:["Microwave rice pouches per package (usually 90 seconds each). Pop these in while you start step 2 — only 90 sec each.","Heat a large skillet over medium-high heat. Add beef, break up with spoon.","Cook 6 min until browned. Drain excess fat.","Season beef with garlic powder, 1 tsp salt. Pour in soy sauce, toss to coat. Cook 1 min more.","Meanwhile, microwave frozen stir-fry veggies per bag (usually 4 min).","Build bowls: rice on bottom, beef, veggies.","Top with shredded cheese (residual heat melts it).","Drizzle sesame oil over top for flavor."], baby:"Plain rice with soft veggies." },
  { id: 64, name: "Quick Turkey Ranch Wraps", time: "15 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF2F", tags: ["turkey", "tortilla", "quick"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"ranch dressing",qty:"1 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"tomato",qty:"2",aisle:"Produce"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"}], steps:["Heat a large skillet over medium-high heat. Add turkey, break up with spoon.","Cook 6 min until no pink remains (165F).","Sprinkle taco seasoning over turkey, add 1/3 cup water. Reduce heat to medium-low, simmer 3 min until sauce thickens and coats turkey.","Warm tortillas in microwave (wrap stack in damp paper towel, 30 sec).","Shred lettuce thin, dice tomatoes into 1/4-inch cubes.","Build each wrap: tortilla, ranch smeared down center, generous turkey mix, cheese, lettuce, tomato.","Fold sides in, roll tightly from the bottom.","Cut in half on a diagonal and serve."], baby:"Plain turkey and shredded cheese, no wrap." },
  { id: 65, name: "15-Min Chicken Caprese", time: "15 min", protein: "3 lbs chicken cutlets", emoji: "\uD83C\uDF45", tags: ["chicken", "quick", "italian"], ingredients: [{item:"chicken cutlets (thin)",qty:"3 lbs",aisle:"Proteins"},{item:"fresh mozzarella",qty:"16 oz",aisle:"Dairy"},{item:"tomato",qty:"4",aisle:"Produce"},{item:"fresh basil",qty:"1 bunch",aisle:"Produce"},{item:"balsamic glaze",qty:"1 bottle (8 oz)",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"crusty bread",qty:"1 loaf (1 loaf)",aisle:"Grains"}], steps:["Pat chicken cutlets dry. Season both sides with 1 tsp salt, 1/2 tsp pepper, garlic powder.","Heat 3 tbsp olive oil in a large skillet over medium-high heat.","Add cutlets (don't crowd, do in 2 batches if needed). Sear 3 min per side until deep golden brown and 165F internal.","Slice tomatoes and fresh mozzarella into 1/4-inch rounds.","Reduce heat to low. Top each cutlet with a tomato slice and a mozzarella slice.","Cover skillet with lid for 2 min until cheese melts and sauce-like juice forms.","Tear fresh basil over top.","Drizzle with balsamic glaze, serve with crusty bread to mop up the juices."], baby:"Soft bread pieces with melted cheese." },
  { id: 66, name: "Quick Breakfast Burrito Bowls", time: "15 min", protein: "12 eggs", emoji: "\uD83E\uDD5A", tags: ["eggs", "rice", "quick"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"white rice (microwave)",qty:"3 pouches",aisle:"Grains"},{item:"black beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"avocado",qty:"2",aisle:"Produce"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Microwave rice pouches per package (usually 90 seconds each). Pop these in while you start step 2 — only 90 sec each.","Heat drained black beans in a small saucepan over medium-low, 3-4 min until warmed through. Season with a pinch of salt.","Melt 2 tbsp butter in a large nonstick skillet over medium-low heat.","Whisk eggs with a pinch of salt. Pour into pan, push gently from edges to center with spatula, 3-4 min until just set but still glossy.","Slice avocados.","Build bowls: rice, beans, eggs.","Top with shredded cheese (residual heat melts it), generous spoonfuls of salsa, avocado slices.","Finish with a dollop of sour cream."], baby:"Rice with scrambled egg and soft beans." },
  { id: 67, name: "15-Min Steak Salad Bowls", time: "15 min", protein: "3 lbs steak", emoji: "\uD83E\uDD57", tags: ["steak", "quick"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"mixed greens",qty:"10 oz",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy"},{item:"ranch dressing",qty:"1 cup",aisle:"Dairy"},{item:"crusty bread",qty:"1 loaf (1 loaf)",aisle:"Grains"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Pat steak dry with paper towels — crucial for a good sear. Season both sides heavily with 1.5 tsp salt and 1 tsp pepper.","Heat 3 tbsp olive oil in a large cast iron or heavy skillet over high heat until just smoking.","Add steak, don't move it. Sear 4 min, flip, cook 4 more min (medium-rare: 130F internal).","Transfer to cutting board, rest 3 min — this redistributes juices.","Slice thin against the grain (perpendicular to muscle fibers).","Meanwhile, halve cherry tomatoes and slice bell peppers into thin strips.","Build bowls: mixed greens on bottom, then tomatoes, peppers, steak strips.","Top with shredded cheese, drizzle with ranch. Serve with warm crusty bread."], baby:"Small steak bits and soft bread." },
  { id: 68, name: "Quick Chicken Bacon Ranch Pasta", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF5D", tags: ["chicken", "pasta", "quick"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"rotini pasta",qty:"1 lb",aisle:"Grains"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"ranch dressing",qty:"1 cup",aisle:"Dairy"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"frozen peas",qty:"1.5 cups",aisle:"Frozen"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (usually 9 min). Add frozen peas in the last 2 min of cooking (no need to thaw). Drain, reserving 1/2 cup pasta water. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Meanwhile, heat a skillet over medium heat. Add bacon, cook 6 min flipping halfway until crispy. Transfer to paper towels, chop.","Dice chicken into 1/2-inch cubes. Season with 1 tsp salt, 1/2 tsp pepper, 1 tsp garlic powder.","In the same skillet, add 2 tbsp olive oil, heat over medium-high.","Cook chicken 6 min, stirring every 2 min, until golden and 165F internal.","Reduce heat to low. Add drained pasta and peas to the skillet.","Pour in ranch and add cheese. Toss until cheese melts and coats pasta (splash in pasta water if too thick).","Fold in bacon, serve immediately."], baby:"Plain pasta pieces with a little cheese." },
  { id: 69, name: "15-Min Loaded Nachos", time: "20 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDDC0", tags: ["beef", "tortilla", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"tortilla chips",qty:"2 bags (13 oz each)",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"black beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"taco seasoning",qty:"2 packets",aisle:"Pantry"},{item:"jalapenos",qty:"1 jar (12 oz) pickled",aisle:"Canned"}], steps:["Preheat oven to 425F. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Heat a large skillet over medium-high heat. Add beef, break up with spoon.","Cook 6 min until browned. Drain excess fat, then sprinkle taco seasoning over beef, stir to coat.","Spread tortilla chips in an even layer on a large sheet pan — don't overlap too much or middle chips get soggy.","Top with beef, drained beans, then an even layer of cheese.","Bake 6 min until cheese is fully melted and bubbly.","Remove from oven. Drizzle with salsa and sour cream (don't bake these — they'd burn).","Scatter pickled jalapenos over top. Serve immediately — nachos wait for no one."], baby:"Soft beans with a little cheese, no chips." },
  { id: 70, name: "Quick Honey Mustard Chicken", time: "20 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDF6F", tags: ["chicken", "potato", "quick"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"baby potatoes (microwave)",qty:"2 bags (24 oz each)",aisle:"Produce"},{item:"honey",qty:"1/3 cup",aisle:"Pantry"},{item:"dijon mustard",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"green beans (frozen)",qty:"1 bag (12 oz)",aisle:"Frozen"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Microwave potato bags per package (usually 5-6 min). While they cook, start the chicken.","Dice chicken into 1/2-inch cubes. Season with 1 tsp salt, 1/2 tsp pepper.","Heat 2 tbsp olive oil in a large skillet over medium-high heat.","Add chicken, spread in a single layer. Cook 8 min, stirring every 2 min, until golden and 165F internal.","Microwave frozen green beans per package (usually 4 min).","In a small bowl whisk: honey, dijon mustard, minced garlic.","Pour sauce over chicken, reduce heat to medium. Simmer 2 min, stirring, until sauce thickens and glazes chicken.","Halve cooked potatoes, toss with butter and a pinch of salt. Plate potatoes, chicken, and green beans."], baby:"Soft potato pieces and small chicken bits." },

  // ===== GLOBAL FLAVORS (71-85) =====
  { id: 71, name: "Chicken Piccata & Pasta", time: "20 min", protein: "3 lbs chicken cutlets", emoji: "\uD83C\uDDEE\uD83C\uDDF9", tags: ["chicken", "pasta", "italian", "quick"], ingredients: [{item:"chicken cutlets",qty:"3 lbs",aisle:"Proteins"},{item:"angel hair pasta",qty:"1 lb",aisle:"Grains"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"lemon",qty:"3",aisle:"Produce"},{item:"capers",qty:"1 jar (3 oz)",aisle:"Canned"},{item:"chicken broth",qty:"1.5 cups",aisle:"Canned"},{item:"flour",qty:"1/2 cup",aisle:"Pantry"},{item:"parsley",qty:"small bunch",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Bring a large pot of heavily salted water to a boil. Cook angel hair per package (only 3-4 min — it cooks fast). Drain. Once the water is on, jump to the next step — work in parallel while pasta cooks.","On a plate, mix flour with 1 tsp salt and 1/2 tsp pepper. Dredge each cutlet in flour, shaking off excess.","Heat 3 tbsp olive oil in a large skillet over medium-high heat until shimmering.","Add cutlets (don't crowd — do in 2 batches). Sear 3 min per side until deep golden brown. Transfer to a plate.","Reduce heat to medium. Melt 4 tbsp butter, add minced garlic, cook 1 min until fragrant.","Pour in chicken broth and juice of 2-3 lemons. Add drained capers. Bring to a simmer, scraping browned bits with wooden spoon, 4 min until slightly reduced.","Whisk in remaining 2 tbsp cold butter for a silky sauce.","Return cutlets to sauce to rewarm. Serve over pasta, top with chopped parsley and extra sauce."], baby:"Plain pasta with a little butter." },
  { id: 72, name: "Beef Ragu Pappardelle", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDDEE\uD83C\uDDF9", tags: ["beef", "pasta", "italian"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"pappardelle pasta",qty:"1 lb",aisle:"Grains"},{item:"crushed tomatoes",qty:"2 cans (28 oz each)",aisle:"Canned"},{item:"tomato paste",qty:"3 tbsp",aisle:"Canned"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pappardelle per package (usually 7-8 min). Reserve 1 cup pasta water, drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Grate carrots on the fine side of a box grater (they'll melt into the sauce for natural sweetness).","Heat 3 tbsp olive oil in a large deep skillet or Dutch oven over medium-high heat.","Add beef, grated carrots, and minced garlic. Break up beef with spoon, cook 8 min until browned. Drain excess fat.","Push beef to one side, add tomato paste to empty space. Stir and cook 2 min until it darkens slightly — this deepens the flavor.","Stir tomato paste into beef. Add crushed tomatoes, italian seasoning, 1 tsp salt, 1/2 tsp pepper.","Reduce heat to medium-low, simmer uncovered 12 min, stirring occasionally, until thickened.","While that simmers, add pasta and butter to the sauce, toss to coat (splash in pasta water if needed). Serve with generous parmesan."], baby:"Plain pasta with a little sauce." },
  { id: 73, name: "Chicken Tikka Masala", time: "30 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDDEE\uD83C\uDDF3", tags: ["chicken", "rice", "indian"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"basmati rice",qty:"2 cups",aisle:"Grains"},{item:"tikka masala simmer sauce",qty:"2 jars (15 oz each)",aisle:"Canned"},{item:"heavy cream",qty:"1/2 cup",aisle:"Dairy"},{item:"naan bread",qty:"8",aisle:"Grains"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"peas (frozen)",qty:"1 cup",aisle:"Frozen"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook basmati rice per package (usually 1 cup rice + 1.75 cups water, simmer 18 min covered, then rest 5 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Dice chicken into 1-inch cubes. Season with 1/2 tsp salt.","Heat 2 tbsp olive oil in a large deep skillet over medium-high heat.","Add chicken and minced garlic. Cook 8 min, stirring occasionally, until chicken is golden on outside and cooked through (165F internal).","Pour in simmer sauce and heavy cream. Stir to combine, bring to a gentle simmer.","Add frozen peas (no need to thaw). Reduce heat to medium-low, simmer 8 min, stirring occasionally, until sauce thickens slightly.","While that simmers, stir in butter at the end for extra richness.","Warm naan under broiler 1-2 min or in a dry skillet 30 sec per side until charred in spots. Serve chicken over rice with naan for scooping."], baby:"Plain rice with small chicken pieces, skip sauce if spicy.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },
  { id: 74, name: "Korean Bulgogi Beef Bowls", time: "25 min", protein: "3 lbs sirloin", emoji: "\uD83C\uDDF0\uD83C\uDDF7", tags: ["beef", "rice", "korean"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/3 cup",aisle:"Pantry"},{item:"pear",qty:"1",aisle:"Produce"},{item:"garlic",qty:"6 cloves",aisle:"Produce"},{item:"sesame oil",qty:"3 tbsp",aisle:"Pantry"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"sesame seeds",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Slice steak very thin against the grain (freezing for 15 min first makes this easier).","Grate the pear on the fine side of a box grater (its enzymes tenderize the beef — traditional Korean trick).","In a large bowl whisk: grated pear, soy sauce, brown sugar, minced garlic.","Add steak to marinade, toss to coat. Let sit 10 min while you prep other things.","Julienne carrots into matchsticks. Heat 1 tbsp sesame oil in a skillet over medium heat, saute carrots 3 min until tender-crisp. Remove to a plate.","Heat 2 tbsp sesame oil in same skillet over high heat until just smoking. Add beef in a single layer (discard excess marinade). Sear 2 min without stirring, then toss and cook 2 more min.","Build bowls: rice, beef, carrots. Top with sesame seeds."], baby:"Plain rice with soft carrot and tiny beef.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 75, name: "Chicken Souvlaki Plates", time: "25 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDDEC\uD83C\uDDF7", tags: ["chicken", "bread", "greek"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"pita bread",qty:"8",aisle:"Grains"},{item:"greek yogurt",qty:"16 oz",aisle:"Dairy"},{item:"cucumber",qty:"2",aisle:"Produce"},{item:"tomato",qty:"3",aisle:"Produce"},{item:"feta cheese",qty:"8 oz",aisle:"Dairy"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"oregano",qty:"1 tbsp",aisle:"Pantry"}], steps:["Cube chicken into 1-inch pieces. In a large bowl, toss with 3 tbsp olive oil, juice of 1 lemon, minced garlic, oregano, 1 tsp salt, 1/2 tsp pepper.","Let chicken marinate 10 min while you prep sides.","Grate cucumbers on a box grater. Squeeze out water with your hands (key step — prevents watery tzatziki).","In a bowl, mix grated cucumber with greek yogurt, 1 tbsp minced garlic, juice of 1/2 lemon, pinch of salt.","Heat a large skillet over medium-high heat, add 1 tbsp olive oil. Cook chicken 10 min, turning occasionally, until charred on edges and 165F internal.","Dice tomatoes into 1/2-inch cubes.","Warm pitas in a dry skillet 30 sec per side, or wrap in foil and warm in 300F oven 5 min.","Plate: pita, chicken, tzatziki, tomatoes, crumbled feta. Drizzle extra olive oil over top."], baby:"Soft pita pieces, plain chicken bits." },
  { id: 76, name: "Chicken Yakisoba Noodles", time: "20 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDDEF\uD83C\uDDF5", tags: ["chicken", "pasta", "japanese", "quick"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"yakisoba noodles",qty:"3 packs",aisle:"Grains"},{item:"cabbage",qty:"1 small head",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"yakisoba sauce",qty:"1 bottle (12 oz)",aisle:"Pantry"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"soy sauce",qty:"2 tbsp",aisle:"Pantry"}], steps:["Prep yakisoba noodles per package (most just need a warm water rinse to loosen).","Dice chicken into 1/2-inch cubes. Season with 1/2 tsp salt.","Heat 2 tbsp sesame oil in a large skillet or wok over medium-high heat.","Add chicken, cook 6 min, stirring occasionally, until golden and 165F internal.","Meanwhile, shred cabbage thin, julienne carrots, slice bell peppers into strips.","Add minced garlic to chicken, stir 30 seconds until fragrant. Add cabbage, carrots, peppers.","Stir-fry 4 min until cabbage wilts and vegetables are tender-crisp.","Add noodles and yakisoba sauce, tossing with tongs to coat everything. Cook 3 min to heat through and let sauce glaze noodles. Drizzle with soy sauce."], baby:"Soft noodle pieces and cabbage.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 77, name: "Chicken Gyros with Rice", time: "25 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDDEC\uD83C\uDDF7", tags: ["chicken", "rice", "greek"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"basmati rice",qty:"2 cups",aisle:"Grains"},{item:"pita bread",qty:"8",aisle:"Grains"},{item:"greek yogurt",qty:"16 oz",aisle:"Dairy"},{item:"cucumber",qty:"2",aisle:"Produce"},{item:"tomato",qty:"3",aisle:"Produce"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"oregano",qty:"1 tbsp",aisle:"Pantry"}], steps:["Cook basmati rice per package (1 cup rice + 1.75 cups water), stirring in 1 tbsp olive oil and juice of 1 lemon.","Slice chicken into thin strips. In a bowl, toss with 3 tbsp olive oil, minced garlic, oregano, juice of 1 lemon, 1 tsp salt, 1/2 tsp pepper.","Heat a large skillet over medium-high heat. Add chicken with marinade, spread in single layer.","Cook 10 min, stirring every 2-3 min, until edges are charred and chicken is 165F internal.","Meanwhile, grate cucumbers on a box grater. Squeeze out water with your hands. Mix with greek yogurt and 1 tbsp minced garlic for tzatziki.","Dice tomatoes into 1/2-inch cubes.","Warm pitas in a dry skillet 30 sec per side, or wrap in foil and heat in 300F oven 5 min.","Serve plates: rice, chicken, pita folded on side, tzatziki, diced tomatoes."], baby:"Soft rice and small chicken pieces." },
  { id: 78, name: "Beef Carne Asada Tacos", time: "20 min", protein: "3 lbs skirt steak", emoji: "\uD83C\uDDF2\uD83C\uDDFD", tags: ["steak", "tortilla", "mexican", "quick"], ingredients: [{item:"skirt steak",qty:"3 lbs",aisle:"Proteins"},{item:"corn tortillas",qty:"16",aisle:"Grains"},{item:"lime",qty:"3",aisle:"Produce"},{item:"cilantro",qty:"1 bunch",aisle:"Produce"},{item:"garlic",qty:"6 cloves",aisle:"Produce"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"avocado",qty:"3",aisle:"Produce"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"olive oil",qty:"5 tbsp",aisle:"Pantry"}], steps:["In a shallow dish, whisk 1/4 cup olive oil with juice of 2 limes, minced garlic, cumin, 1 tsp salt, 1/2 tsp pepper.","Add steak to marinade, flip to coat both sides. Let sit 10 min (or longer if you can).","Heat a large cast iron pan over high heat until smoking. Add 1 tbsp oil.","Add steak (shake off excess marinade first). Sear 4 min per side — you want a dark char.","Transfer to cutting board, rest 5 min — this is critical for juicy meat.","Chop steak into small bite-sized pieces (traditional carne asada style).","Warm corn tortillas 15 sec per side in a dry skillet until pliable and charred in spots. Stack and cover with a towel.","Mash avocado with juice of 1 lime and a pinch of salt. Build tacos: 2 stacked tortillas, steak, avocado, cheese, torn cilantro, salsa."], baby:"Soft tortilla pieces with avocado." },
  { id: 79, name: "Chicken Pad Thai", time: "20 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDDF9\uD83C\uDDED", tags: ["chicken", "pasta", "thai", "quick"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"rice noodles",qty:"14 oz",aisle:"Grains"},{item:"eggs",qty:"4",aisle:"Dairy"},{item:"pad thai sauce",qty:"1 jar (8 oz)",aisle:"Canned"},{item:"bean sprouts",qty:"8 oz",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"peanuts",qty:"1/2 cup",aisle:"Pantry"},{item:"lime",qty:"2",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"sesame oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Soak rice noodles in a large bowl of hot tap water for 8 min until pliable but still firm. Drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Dice chicken into 1/2-inch cubes. Julienne carrots.","Heat 2 tbsp sesame oil in a large wok or skillet over medium-high heat.","Add chicken, cook 6 min until golden and 165F internal.","Push chicken to one side. Add 1 tbsp oil to empty side, crack eggs in, scramble 1 min.","Stir eggs into chicken. Add minced garlic and carrots, stir-fry 2 min.","Add drained noodles and pad thai sauce, toss with tongs for 3 min until noodles are tender and sauce coats everything.","Plate and top with bean sprouts, chopped peanuts, and lime wedges to squeeze."], baby:"Plain noodles with scrambled egg bits.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 80, name: "Chicken Cacciatore & Polenta", time: "30 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDDEE\uD83C\uDDF9", tags: ["chicken", "italian"], ingredients: [{item:"chicken thighs bone-in",qty:"3 lbs",aisle:"Proteins"},{item:"instant polenta",qty:"2 cups",aisle:"Grains"},{item:"crushed tomatoes",qty:"2 cans (28 oz each)",aisle:"Canned"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"mushrooms",qty:"8 oz",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Pat chicken thighs dry, season both sides with 1 tsp salt and 1/2 tsp pepper.","Heat 3 tbsp olive oil in a large deep skillet over medium-high heat.","Add chicken skin-side down, sear 5 min per side until deeply golden. Transfer to a plate.","Slice bell peppers into strips, quarter mushrooms.","Reduce heat to medium. Add peppers, mushrooms, and minced garlic to the pan, cook 5 min until softened and mushrooms release liquid.","Add crushed tomatoes and italian seasoning, 1 tsp salt. Return chicken to pan, nestling into sauce.","Reduce to medium-low, cover and simmer 15 min until chicken reaches 165F internal.","Meanwhile, cook polenta per package (usually whisk into boiling water, 5 min). Stir in butter and parmesan. Plate polenta, top with chicken and sauce."], baby:"Plain polenta with butter.", quick:"Short on time? skip the side and serve with bread." },
  { id: 81, name: "Beef Bibimbap Bowls", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDDF0\uD83C\uDDF7", tags: ["beef", "rice", "korean"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"eggs",qty:"6",aisle:"Dairy"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"spinach",qty:"6 oz",aisle:"Produce"},{item:"bean sprouts",qty:"8 oz",aisle:"Produce"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"sesame oil",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"sriracha",qty:"small bottle (17 oz)",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","In a small bowl whisk: soy sauce, brown sugar, and 2 tbsp water.","Heat 1 tbsp sesame oil in a large skillet over medium-high heat. Add beef and minced garlic.","Cook 8 min, breaking up with spoon, until browned. Pour in sauce, toss 1 min until glazed.","Julienne carrots into matchsticks. In another pan, heat 1 tbsp sesame oil over medium heat, saute carrots 3 min with a pinch of salt until tender-crisp.","Add spinach to same pan, wilt 2 min. Season with pinch of salt.","In a clean pan with 1 tsp oil, fry eggs sunny-side up until whites are set but yolks are still runny, 3-4 min.","Build bowls: rice, arranged sections of beef, carrots, spinach, bean sprouts, with an egg on top. Offer sriracha on the side (skip for baby/mom if mild)."], baby:"Plain rice, soft carrots, scrambled egg.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 82, name: "Chicken Fajitas with Rice", time: "20 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDDF2\uD83C\uDDFD", tags: ["chicken", "tortilla", "mexican", "quick"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"flour tortillas",qty:"10",aisle:"Grains"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"fajita seasoning",qty:"2 tbsp",aisle:"Pantry"},{item:"lime",qty:"2",aisle:"Produce"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"olive oil",qty:"3 1/2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package, stirring in juice of 1 lime and 1 tsp olive oil while cooking.","Slice chicken into 1/2-inch-thick strips. Slice bell peppers into similar-sized strips.","In a bowl, toss chicken with fajita seasoning and 1 tbsp oil until coated.","Heat 2 tbsp olive oil in a large cast iron or heavy skillet over medium-high heat until shimmering.","Add chicken in a single layer. Cook 8 min, stirring every 2 min, until charred on edges and 165F internal.","Push chicken to one side, add peppers to empty side. Cook 5 min until slightly charred but still crisp.","Warm tortillas 15 sec per side in a dry skillet until pliable. Stack and wrap in a towel to keep warm.","Serve family-style: rice, chicken, peppers, tortillas, cheese, sour cream. Let everyone build their own."], baby:"Plain rice with small chicken pieces.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 83, name: "Turkey Chorizo-Style Rice", time: "30 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDDF2\uD83C\uDDFD", tags: ["turkey", "rice", "mexican"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"black beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"chorizo seasoning",qty:"1 bottle (2 oz) (or 1 taco seasoning packet)",aisle:"Pantry"},{item:"paprika",qty:"1 tbsp",aisle:"Pantry",optional:true},{item:"cumin",qty:"2 tsp",aisle:"Pantry",optional:true},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"chili powder",qty:"1 tbsp",aisle:"Pantry",optional:true},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Heat 2 tbsp olive oil in a large skillet over medium-high heat.","Add turkey and minced garlic. Break up with spoon, cook 8 min until no pink remains (165F).","Season generously with chorizo seasoning (or 1 taco seasoning packet) plus 1 tsp salt. (No blend? Use 1 tbsp paprika + 2 tsp cumin + 1 tbsp chili powder.). Stir to coat — this creates the chorizo-style flavor without actual chorizo.","Add diced tomatoes with juice, simmer 5 min on medium-low until most liquid evaporates.","Meanwhile heat drained black beans in a small pan over medium-low, 3-4 min.","Build bowls: rice, turkey, beans, shredded cheese.","Spoon any remaining tomato juice over top for extra flavor."], baby:"Rice with soft beans and cheese.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },
  { id: 84, name: "Chicken Chow Mein", time: "20 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDDE8\uD83C\uDDF3", tags: ["chicken", "pasta", "chinese", "quick"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"chow mein noodles",qty:"14 oz",aisle:"Grains"},{item:"cabbage",qty:"1 small head",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"celery",qty:"3 stalks",aisle:"Produce"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"hoisin sauce",qty:"3 tbsp",aisle:"Pantry"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"}], steps:["Cook chow mein noodles per package (usually 3-4 min in boiling water). Drain and rinse under cold water to stop cooking. While the water heats, prep the chicken and veggies.","Dice chicken into 1/2-inch cubes. Season with 1/2 tsp salt.","Heat 2 tbsp sesame oil in a large wok or skillet over medium-high heat.","Add chicken, cook 6 min, stirring occasionally, until golden and 165F internal.","Add minced garlic and grated ginger, stir 30 seconds until fragrant.","Shred cabbage thin, julienne carrots, slice celery thin. Add all to pan, stir-fry 4 min until cabbage wilts and veggies are tender-crisp.","Add drained noodles. Pour in soy sauce and hoisin, tossing with tongs to coat everything.","Cook 3 min, stirring, until noodles are heated through and sauce clings to everything glossy."], baby:"Soft noodle pieces and shredded cabbage." },
  { id: 85, name: "Cajun Chicken Pasta", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF36", tags: ["chicken", "pasta", "cajun"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"penne pasta",qty:"1 lb",aisle:"Grains"},{item:"heavy cream",qty:"2 cups",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"cajun seasoning",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Bring a large pot of heavily salted water to a boil. Cook pasta per package (9-11 min for al dente). Drain. Once the water is on, jump to step 2 — you'll work in parallel while pasta cooks.","Slice chicken into 1/2-inch strips. Toss in a bowl with cajun seasoning (start with 1 tbsp for mild — add more if spicier is OK) and 1 tbsp olive oil.","Heat remaining olive oil in a large skillet over medium-high heat. Add chicken, spread in single layer.","Cook 8 min, stirring every 2-3 min, until blackened on edges and 165F internal. Transfer to a plate.","Slice bell peppers into thin strips.","Reduce heat to medium. Melt butter in same pan, add peppers and minced garlic. Cook 4 min until peppers soften.","Pour in heavy cream, simmer 2 min to reduce slightly. Stir in parmesan until smooth.","Return chicken to pan with pasta, toss to coat. If too thick, splash in a bit of water. Serve immediately."], baby:"Plain pasta with a little cream sauce." },

  // ===== NEW FORMATS & VARIETY (86-100) =====
  { id: 86, name: "Loaded Baked Potatoes", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD54", tags: ["beef", "potato"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"large russet potatoes",qty:"8",aisle:"Produce"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"shredded cheddar",qty:"3 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"bacon",qty:"10 slices",aisle:"Proteins"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"}], steps:["Pierce each potato 4-5 times with a fork. Place on a microwave-safe plate, microwave on high 8-10 min, flipping halfway, until fork-tender all the way through.","Meanwhile, heat a large skillet over medium heat. Add bacon, cook 6 min flipping halfway until crispy. Transfer to paper towels, let cool, then crumble.","In the same skillet over medium-high heat, add beef. Season with garlic powder, 1 tsp salt, 1/2 tsp pepper.","Break up with spoon and cook 8 min until browned. Drain excess fat.","Meanwhile, cut broccoli into small florets. Steam in a covered pot with 1 inch water, 5 min until tender-crisp. Chop into smaller pieces.","Split each hot potato lengthwise (careful — steam). Fluff the insides with a fork and add a pat of butter to each so it melts in.","Pile on the toppings: beef, broccoli, generous shredded cheese.","Let cheese melt 1 min from residual heat, then add crumbled bacon and a dollop of sour cream."], baby:"Mashed potato inside with butter." },
  { id: 87, name: "Chicken Parm Sliders", time: "20 min", protein: "3 lbs chicken tenders", emoji: "\uD83C\uDF54", tags: ["chicken", "bread", "italian", "quick"], ingredients: [{item:"chicken tenders",qty:"3 lbs",aisle:"Proteins"},{item:"slider buns",qty:"16",aisle:"Grains"},{item:"marinara sauce",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"mozzarella",qty:"2 cups shredded",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"}], steps:["Preheat oven to 425F. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Set up a breading station: one shallow bowl with 2 beaten eggs, another with breadcrumbs mixed with 1/2 cup parmesan and 1 tsp garlic powder.","Pat tenders dry with paper towels, season lightly with salt and pepper.","Dip each tender in egg (let excess drip off), then press firmly into breadcrumbs to coat both sides.","Heat 1/4 cup olive oil in a large skillet over medium heat. Pan-fry tenders 3 min per side until deeply golden. Drain on paper towels.","Slice slider buns in half horizontally (keep the 12 tops/bottoms connected as one slab if possible).","Place tender halves on the bottom buns, spoon a little marinara over each, then top with mozzarella.","Bake 5 min until cheese is fully melted and bubbly. Top with bun halves, serve immediately."], baby:"Soft bun with a little cheese.", quick:"Short on time? Use skip the breading and pan-sear plain (saves ~10 min)." },
  { id: 88, name: "Breakfast-for-Dinner: Waffles & Eggs", time: "20 min", protein: "14 eggs + bacon", emoji: "\uD83E\uDDC7", tags: ["eggs", "bread", "breakfast", "quick"], ingredients: [{item:"eggs",qty:"14",aisle:"Dairy"},{item:"bacon",qty:"16 slices",aisle:"Proteins"},{item:"frozen waffles",qty:"2 boxes (10 ct each)",aisle:"Frozen"},{item:"syrup",qty:"1 bottle (12 oz)",aisle:"Pantry"},{item:"butter",qty:"1 stick",aisle:"Dairy"},{item:"berries",qty:"2 pints",aisle:"Produce"},{item:"whipped cream",qty:"1 can (6.5 oz)",aisle:"Dairy"}], steps:["Preheat oven to 200F (for keeping everything warm as you go). The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Heat a large skillet over medium heat. Add bacon, cook 8 min flipping halfway until crispy. Transfer to a plate and keep warm in oven.","Toast waffles per package (usually 3-4 min in toaster) in batches. Butter them generously while hot and transfer to oven.","Crack all eggs into a bowl, whisk with a pinch of salt until uniform pale yellow.","Wipe the bacon pan, reduce heat to medium-low. Melt 4 tbsp butter.","Pour in eggs. Let sit 30 seconds, then gently push from edges to center with spatula, making soft curds. Cook 3-4 min until just set but still glossy.","Rinse berries and pat dry. Quarter any large strawberries.","Plate: stack of buttery waffles, eggs, bacon, berries. Pass syrup and whipped cream at the table."], baby:"Small waffle pieces, scrambled eggs, soft berries." },
  { id: 89, name: "Cheeseburger Rice Skillet", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF54", tags: ["beef", "rice"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"shredded cheddar",qty:"3 cups",aisle:"Dairy"},{item:"beef broth",qty:"2 cups",aisle:"Canned"},{item:"ketchup",qty:"1/3 cup",aisle:"Pantry"},{item:"mustard",qty:"2 tbsp",aisle:"Pantry"},{item:"pickles",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Heat a large deep skillet over medium-high heat. Add beef, break up with wooden spoon.","Cook 8 min until browned, stirring to crumble. Drain excess fat.","Season with garlic powder, 1 tsp salt, 1/2 tsp pepper.","Add uncooked rice, beef broth, ketchup, mustard, and 2 cups water. Stir everything to combine.","Bring to a boil, then reduce heat to low. Cover and simmer 18 min without stirring (this cooks the rice evenly).","While that simmers, remove lid — rice should be tender and liquid absorbed. If still wet, cover 2 more min.","Turn off heat. Stir in butter and 2 cups of the cheese until melted and creamy.","Top with remaining cheese, cover with lid 2 min until melted. Scatter chopped pickles over top for the classic cheeseburger tang."], baby:"Plain rice and small pieces of beef." },
  { id: 90, name: "Chicken Shawarma Bowls", time: "30 min", protein: "3 lbs chicken thighs", emoji: "\uD83E\uDD59", tags: ["chicken", "rice", "middle-eastern"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"basmati rice",qty:"2 cups",aisle:"Grains"},{item:"greek yogurt",qty:"16 oz",aisle:"Dairy"},{item:"cucumber",qty:"2",aisle:"Produce"},{item:"tomato",qty:"3",aisle:"Produce"},{item:"hummus",qty:"1 tub",aisle:"Dairy"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"shawarma seasoning",qty:"1 bottle (2 oz) (Mediterranean blend)",aisle:"Pantry"},{item:"paprika",qty:"1 tbsp",aisle:"Pantry",optional:true},{item:"cumin",qty:"2 tsp",aisle:"Pantry",optional:true},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"}], steps:["Cook basmati rice per package (1 cup rice + 1.75 cups water, 18 min covered, rest 5 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Slice chicken into 1/2-inch-thick strips. In a bowl, toss with 1/4 cup olive oil, 2-3 tbsp shawarma seasoning, minced garlic, juice of 1 lemon, 1 tsp salt, 1/2 tsp pepper. (No blend? Use 1 tbsp paprika + 2 tsp cumin instead.)","Let marinate 10 min while rice cooks.","Heat a large skillet over medium-high heat (no extra oil needed — marinade has enough).","Add chicken, spread in single layer. Cook 10 min, stirring every 2-3 min, until edges are charred and 165F internal.","Meanwhile, dice cucumber and tomato into 1/4-inch cubes.","In a small bowl, mix greek yogurt with 1 tbsp minced garlic, juice of 1/2 lemon, pinch of salt for a quick yogurt sauce.","Build bowls: rice, chicken, cucumber, tomato, big scoop of hummus, drizzle of yogurt sauce."], baby:"Plain rice with soft chicken pieces and hummus.", quick:"Short on time? skip the marinade — season right before cooking." },
  { id: 91, name: "Turkey Zucchini Boats", time: "30 min", protein: "3 lbs ground turkey", emoji: "\uD83E\uDD52", tags: ["turkey", "italian"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"zucchini",qty:"6 large",aisle:"Produce"},{item:"marinara sauce",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"mozzarella",qty:"2 cups shredded",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"crusty bread",qty:"1 loaf (1 loaf)",aisle:"Grains"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 400F. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Halve zucchini lengthwise. Using a spoon, scoop out the seed-y middle, leaving about 1/4-inch of flesh as a wall (don't dig too deep or they fall apart).","Place zucchini boats cut-side up in a 9x13 baking dish.","Heat 2 tbsp olive oil in a large skillet over medium-high heat. Add turkey and minced garlic, break up with spoon.","Cook 8 min until turkey is no longer pink. Season with italian seasoning, 1 tsp salt, 1/2 tsp pepper.","Stir in half the marinara, simmer 2 min to combine.","Spoon filling into zucchini boats, mounding slightly. Top with remaining marinara, then mozzarella and parmesan.","Bake 20 min until cheese is bubbly and golden and zucchini is fork-tender. Serve with crusty bread to soak up juices."], baby:"Soft zucchini scooped out, bread pieces.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },
  { id: 92, name: "Steak Frites", time: "30 min", protein: "3 lbs steak", emoji: "\uD83C\uDDEB\uD83C\uDDF7", tags: ["steak", "potato", "french"], ingredients: [{item:"sirloin or ribeye",qty:"3 lbs",aisle:"Proteins"},{item:"frozen fries",qty:"2 bags (32 oz each)",aisle:"Frozen"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"green beans",qty:"1 lb",aisle:"Produce"},{item:"parsley",qty:"small bunch",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"}], steps:["Bake frozen fries per package (usually 20 min at 425F, flipping halfway). Pop the fries in, then start the next step right away — they'll cook while you work.","Meanwhile, pat steak dry with paper towels — critical for a good sear. Season both sides heavily with 1 tsp salt and 1/2 tsp pepper.","Heat 3 tbsp olive oil in a large cast iron skillet over high heat until just smoking.","Add steak, don't move it. Sear 4 min, flip, cook 4 min more (medium-rare: 130F internal).","Transfer to cutting board, rest 5 min — this is non-negotiable for juicy meat.","Meanwhile, melt 4 tbsp butter in a small pan over low heat with minced garlic and chopped parsley. Warm 2 min (don't brown garlic).","Trim green beans, steam in a covered pot with 1 inch water, 5 min until tender-crisp.","Slice steak against the grain. Plate: fries tossed with parmesan, steak drizzled with garlic-parsley butter, green beans. Add 2 tbsp extra butter to steak resting juices, spoon over top."], baby:"Soft fry pieces and green beans.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },
  { id: 93, name: "Chicken Lettuce Wraps", time: "15 min", protein: "3 lbs ground chicken", emoji: "\uD83E\uDD57", tags: ["chicken", "asian", "quick"], ingredients: [{item:"ground chicken",qty:"3 lbs",aisle:"Proteins"},{item:"white rice (microwave)",qty:"3 pouches",aisle:"Grains"},{item:"butter lettuce",qty:"2 heads",aisle:"Produce"},{item:"water chestnuts",qty:"2 cans (8 oz each)",aisle:"Canned"},{item:"hoisin sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"soy sauce",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Microwave rice pouches per package (usually 90 seconds each). Pop these in while you start step 2 — only 90 sec each.","Heat 2 tbsp sesame oil in a large skillet over medium-high heat.","Add ground chicken, break up with a wooden spoon. Cook 6 min until no pink remains (165F).","Add minced garlic and grated ginger, stir 1 min until fragrant.","Drain and chop water chestnuts (they add great crunch). Add to chicken, cook 2 min.","Reduce heat to medium-low. Pour in hoisin sauce and soy sauce, toss for 1 min to coat everything.","Meanwhile, separate butter lettuce leaves and rinse under cold water, pat dry with a towel.","Serve family-style: rice in bowls, chicken mixture, stack of lettuce cups. Each person scoops chicken + rice into a lettuce cup to eat like a taco."], baby:"Plain rice with small chicken pieces." },
  { id: 94, name: "Baked Chicken Drumsticks & Roasted Veggies", time: "35 min", protein: "3.5 lbs drumsticks", emoji: "\uD83C\uDF57", tags: ["chicken", "potato"], ingredients: [{item:"chicken drumsticks",qty:"3.5 lbs",aisle:"Proteins"},{item:"baby potatoes",qty:"20",aisle:"Produce"},{item:"carrots",qty:"6",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"chicken seasoning",qty:"1 bottle (3 oz) (poultry rub or Italian seasoning blend)",aisle:"Pantry"},{item:"garlic powder",qty:"1 tbsp",aisle:"Pantry",optional:true},{item:"paprika",qty:"2 tsp",aisle:"Pantry",optional:true},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"parsley",qty:"small bunch",aisle:"Produce"}], steps:["Preheat oven to 425F. Line a large sheet pan with parchment or foil. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Halve baby potatoes, peel and chunk carrots into 1-inch pieces.","On the sheet pan, toss potatoes and carrots with 3 tbsp olive oil, garlic powder, paprika, 1 tsp salt.","Pat drumsticks very dry with paper towels (this is key for crispy skin). Rub with remaining 1 tbsp olive oil, season with 1 tsp salt, 1/2 tsp pepper, remaining paprika.","Arrange drumsticks on top of the vegetables.","Roast 30 min until drumsticks are 175F internal with golden, crispy skin, and veggies are fork-tender and caramelized on edges.","Remove from oven. Dot veggies with butter and toss with chopped parsley.","Serve family-style from the sheet pan."], baby:"Soft potato and carrot pieces, shredded chicken.", quick:"Short on time? frozen fries or microwave the potatoes (saves ~15 min) and assemble with no-cook layers and broil 5 min instead of a full bake." },
  { id: 95, name: "Beef Stir-Fry with Noodles", time: "25 min", protein: "3 lbs flank steak", emoji: "\uD83C\uDF5C", tags: ["beef", "pasta", "asian"], ingredients: [{item:"flank steak",qty:"3 lbs",aisle:"Proteins"},{item:"lo mein noodles",qty:"1 lb",aisle:"Grains"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"stir-fry sauce",qty:"1 bottle (12 oz)",aisle:"Pantry"},{item:"sesame oil",qty:"3 1/2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"}], steps:["Bring a large pot of water to a boil. Cook lo mein noodles per package (usually 4-5 min). Drain, toss with 1 tsp sesame oil to prevent sticking. Once the water is on, jump to the next step — work in parallel while pasta cooks.","Slice steak very thin against the grain (easier if you freeze it 15 min first).","Cut broccoli into small florets, julienne carrots, slice bell peppers into strips.","Heat 2 tbsp sesame oil in a large wok or skillet over high heat until just smoking.","Add beef in a single layer, sear 2 min undisturbed, then stir 1 min. Transfer to a plate.","Add 1 tbsp oil to same pan. Add broccoli, carrots, peppers with minced garlic and grated ginger.","Stir-fry 5 min until veggies are tender-crisp and slightly charred.","Add noodles, beef, and stir-fry sauce. Toss with tongs 3 min until everything is glossy and heated through."], baby:"Soft noodles with carrots." },
  { id: 96, name: "Chicken Ranch Potato Bake", time: "30 min", protein: "3 lbs chicken thighs", emoji: "\uD83E\uDD58", tags: ["chicken", "potato"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"baby potatoes",qty:"24",aisle:"Produce"},{item:"ranch seasoning",qty:"2 packets",aisle:"Pantry"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"bacon",qty:"10 slices",aisle:"Proteins"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Preheat oven to 425F. Line a large sheet pan with parchment. The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Halve baby potatoes, cube chicken into 1-inch pieces.","In a large bowl, toss chicken and potatoes with 1/4 cup olive oil and both packets of ranch seasoning until coated.","Spread in a single layer on sheet pan — don't overcrowd or they'll steam instead of roast.","Bake 20 min until chicken is 165F internal and potatoes are fork-tender.","Meanwhile, cook bacon in a skillet over medium heat 6 min flipping halfway until crispy. Drain on paper towels, crumble.","Cut broccoli into florets.","Pull pan from oven, add broccoli, sprinkle cheese and bacon crumbles over top. Dot with butter. Return to oven 8 min until cheese is melted and broccoli tender-crisp."], baby:"Soft potato and broccoli pieces.", quick:"Short on time? Use skip the oven — stir the cheese in on the stovetop." },
  { id: 97, name: "Orange Chicken & Rice", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF4A", tags: ["chicken", "rice", "chinese"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"orange juice",qty:"1 cup",aisle:"Dairy"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/3 cup",aisle:"Pantry"},{item:"cornstarch",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"sesame oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (2 cups rice + 4 cups water, 18 min). While the rice cooks, move on to the next step right away — they'll finish around the same time.","Cube chicken into 1-inch pieces. Place in a bowl, toss with 2 tbsp cornstarch until fully coated — this is what makes it crispy.","Heat 3 tbsp sesame oil in a large skillet over medium-high heat.","Add chicken in a single layer (don't crowd — do in 2 batches if needed). Pan-fry 8 min, flipping pieces occasionally, until golden and crispy on all sides and 165F internal.","In a bowl whisk: orange juice, soy sauce, brown sugar, minced garlic, and 1 tbsp cornstarch until smooth.","Pour sauce over chicken, stir constantly over medium heat 3 min until it thickens into a glossy glaze that coats everything.","Meanwhile, cut broccoli into florets. Steam in a covered pot with 1 inch water, 5 min until bright green and tender-crisp.","Serve chicken over rice with broccoli on the side."], baby:"Plain rice with soft broccoli, rinsed chicken bits.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },
  { id: 98, name: "Lemon Dill Chicken & Orzo", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDDEC\uD83C\uDDF7", tags: ["chicken", "pasta", "greek"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"orzo pasta",qty:"1 lb",aisle:"Grains"},{item:"lemon",qty:"3",aisle:"Produce"},{item:"dill",qty:"1 bunch",aisle:"Produce"},{item:"feta cheese",qty:"8 oz",aisle:"Dairy"},{item:"spinach",qty:"6 oz",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"chicken broth",qty:"4 cups",aisle:"Canned"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Dice chicken into 1/2-inch cubes. Season with 1 tsp salt, 1/2 tsp pepper.","Heat 3 tbsp olive oil in a large deep skillet over medium-high heat.","Add chicken and minced garlic. Cook 8 min, stirring every 2 min, until golden and 165F internal.","Add uncooked orzo, stir for 1 min to toast slightly (adds nutty flavor).","Pour in chicken broth. Bring to a boil, then reduce to medium-low. Cover and simmer 12 min, stirring occasionally, until orzo is tender and most liquid is absorbed.","While that simmers, add spinach handful by handful, stirring until wilted (2 min).","Turn off heat. Stir in juice of 2 lemons, butter, and half the dill.","Top with crumbled feta and remaining fresh dill. Serve with lemon wedges."], baby:"Plain orzo with a little butter." },
  { id: 99, name: "Beef Goulash", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDDED\uD83C\uDDFA", tags: ["beef", "pasta"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"elbow macaroni",qty:"1 lb",aisle:"Grains"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"beef broth",qty:"2 cups",aisle:"Canned"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"paprika",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"}], steps:["Heat a large Dutch oven or deep skillet over medium-high heat. Add beef and minced garlic, break up with wooden spoon.","Cook 8 min until browned. Drain excess fat.","Add paprika and italian seasoning, stir 1 min to bloom the spices (makes them more fragrant).","Pour in diced tomatoes with juice, tomato sauce, beef broth, and 1 tsp salt. Stir well.","Add uncooked macaroni, stirring to submerge in liquid.","Bring to a boil, then reduce heat to medium-low. Cover and simmer 14 min, stirring every 4-5 min so pasta doesn't stick.","While that simmers, pasta should be tender, sauce thickened. If soupy, simmer uncovered 2-3 more min.","Turn off heat, stir in cheese until melted and creamy. Rest 5 min (sauce thickens as it sits)."], baby:"Plain pasta pieces with a little sauce and cheese.", quick:"Short on time? simmer just 10 min — it's done when everything's hot." },
  { id: 100, name: "Chicken & Waffle Dinner", time: "20 min", protein: "3 lbs chicken tenders", emoji: "\uD83E\uDDC7", tags: ["chicken", "bread", "quick"], ingredients: [{item:"chicken tenders",qty:"3 lbs",aisle:"Proteins"},{item:"frozen waffles",qty:"2 boxes (10 ct each)",aisle:"Frozen"},{item:"flour",qty:"1 cup",aisle:"Pantry"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"breadcrumbs",qty:"1.5 cups",aisle:"Grains"},{item:"syrup",qty:"1 bottle (12 oz)",aisle:"Pantry"},{item:"butter",qty:"1 stick",aisle:"Dairy"},{item:"hot sauce",qty:"small bottle (5 oz)",aisle:"Pantry"},{item:"olive oil",qty:"1/2 cup",aisle:"Pantry"}], steps:["Preheat oven to 200F (for keeping waffles warm). The oven will take ~7 min to preheat — start prepping the next steps while it heats up.","Set up a breading station: one shallow bowl with flour seasoned with 1 tsp salt and 1/2 tsp pepper, one bowl with 3 beaten eggs, one with breadcrumbs.","Pat tenders dry. Dredge each tender in flour (shake off excess), then egg (let excess drip), then press firmly into breadcrumbs.","Heat 1/2 cup olive oil in a large skillet over medium heat until shimmering (a breadcrumb should sizzle immediately).","Pan-fry tenders 3 min per side until deeply golden and 165F internal. Drain on paper towels.","Toast waffles per package (usually 3-4 min in toaster). Butter them generously while hot, transfer to oven to keep warm.","Plate: buttered waffle as base, chicken tenders on top.","Drizzle with syrup. Add a few dashes of hot sauce on the side (for adults — skip for baby)."], baby:"Soft waffle pieces and chicken without crust.", quick:"Short on time? Use skip the breading and pan-sear plain (saves ~10 min)." },
{ id: 101, name: "Chicken Marsala & Mashed Potatoes", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF44", tags: ["chicken","potato"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"mushrooms",qty:"16 oz",aisle:"Produce"},{item:"flour",qty:"1 cup",aisle:"Pantry"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"chicken broth",qty:"1.5 cups",aisle:"Canned"},{item:"heavy cream",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Peel and cube potatoes, cover with water in a pot, boil 15 min until fork-tender. While potatoes boil, move on to the next step.","Pound chicken to even thickness, season with 1 tsp salt and 1/2 tsp pepper, then dredge in flour.","Heat olive oil in a large skillet over medium-high. Sear chicken 4-5 min per side until golden and 165F. Remove to a plate.","Add sliced mushrooms and minced garlic to the same skillet. Cook 5 min until mushrooms release their liquid and brown.","Pour in chicken broth, scrape up the browned bits, and simmer 3 min to reduce by half.","Stir in heavy cream and 2 tbsp butter; simmer 2 min until the sauce coats a spoon. Return chicken to warm through.","Drain potatoes, mash with milk, 2 tbsp butter, 1/2 tsp salt.","Plate mashed potatoes, top with chicken and a generous spoon of mushroom sauce."], baby:"Soft mashed potato and shredded plain chicken (set aside before adding sauce).", quick:"Short on time? Use microwave the potatoes 8 min instead of boiling and instant mashed potatoes (saves ~15 min)." },

  { id: 102, name: "Salisbury Steak & Egg Noodles", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5C", tags: ["beef","pasta"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"egg noodles",qty:"1 lb",aisle:"Grains"},{item:"mushrooms",qty:"12 oz",aisle:"Produce"},{item:"beef broth",qty:"3 cups",aisle:"Canned"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"ketchup",qty:"3 tbsp",aisle:"Pantry"},{item:"soy sauce",qty:"2 tbsp",aisle:"Pantry"},{item:"flour",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Bring a large pot of salted water to a boil for the noodles. Once the water is on, jump to the next step — work in parallel.","Mix ground beef with breadcrumbs, 2 eggs, ketchup, 1 tbsp soy sauce, garlic powder, 1 tsp salt. Form into 8 oval patties.","Heat a large skillet over medium-high. Brown patties 3-4 min per side, then remove to a plate.","Cook egg noodles per package (about 8 min), then drain and toss with butter.","In the patty skillet, add sliced mushrooms; cook 4 min. Sprinkle in flour and stir 1 min.","Whisk in beef broth and 1 tbsp soy sauce; simmer 4 min until gravy thickens.","Return patties to the gravy, simmer 3 min until 160F internal.","Serve patties and gravy over buttered noodles."], baby:"Plain noodles and a bit of crumbled patty (no gravy).", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },

  { id: 103, name: "Chicken Enchilada Casserole", time: "40 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF2F", tags: ["chicken","tortilla"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"corn tortillas",qty:"12",aisle:"Grains"},{item:"enchilada sauce",qty:"2 cans (10 oz each)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 375F. The oven takes ~7 min — start prepping while it heats.","Dice chicken and cook in olive oil over medium-high 6-7 min until 165F. Stir in taco seasoning and 1/4 cup water; simmer 2 min.","Mix the chicken with drained black beans and corn.","Spread a thin layer of enchilada sauce in a 9x13 baking dish.","Layer: 4 tortillas (torn to fit), half the chicken mix, sauce, cheese. Repeat. Top with final tortillas, remaining sauce and cheese.","Bake 22 min until bubbly and the cheese is golden.","Let rest 5 min, then cut into squares. Serve with a dollop of sour cream."], baby:"Soft inside layer with beans and chicken, no sauce-heavy edges.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min) and skip the oven — stir the cheese in on the stovetop." },

  { id: 104, name: "Beef & Cheese Stuffed Shells", time: "40 min", protein: "3 lbs ground beef", emoji: "\uD83D\uDC1A", tags: ["beef","pasta"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"jumbo pasta shells",qty:"1 box (12 oz)",aisle:"Grains"},{item:"ricotta",qty:"2 cups",aisle:"Dairy"},{item:"marinara",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"eggs",qty:"1",aisle:"Dairy"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Preheat oven to 375F. Bring a pot of salted water to a boil. Once water is on, jump ahead.","Boil shells 9 min until just pliable, then drain and lay out to cool.","Brown ground beef with minced garlic over medium-high 7 min. Drain excess fat. Stir in italian seasoning and 1 tsp salt.","Mix ricotta with 1 egg, 1 cup shredded cheese, 1/2 tsp salt. Fold in the cooked beef.","Spread 1 jar marinara in a 9x13 dish. Stuff each shell with the beef-ricotta mix and arrange in the dish.","Top with the second jar of marinara and remaining shredded cheese.","Cover with foil, bake 20 min. Uncover and bake 5 more min until bubbly.","Rest 5 min before serving."], baby:"One shell mashed up — soft pasta, ricotta and beef.", quick:"Short on time? Use skip the oven — stir the cheese in on the stovetop." },

  { id: 105, name: "Chicken Fajita Pasta", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF36\uFE0F", tags: ["chicken","pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"penne",qty:"1 lb",aisle:"Grains"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"fajita seasoning",qty:"1 packet",aisle:"Pantry"},{item:"heavy cream",qty:"1 cup",aisle:"Dairy"},{item:"shredded Mexican blend",qty:"1.5 cups",aisle:"Dairy"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Bring a pot of salted water to a boil for the penne. Once water is on, jump to the next step.","Slice chicken into strips and slice bell peppers. Cook penne per package (about 11 min).","Heat olive oil over medium-high; cook chicken 6 min until 165F. Add peppers and fajita seasoning; cook 4 min.","Pour in diced tomatoes and heavy cream; simmer 3 min.","Stir in shredded cheese until melted and saucy.","Drain pasta, toss into the skillet, and coat well. Add a splash of pasta water if it's tight.","Serve hot."], baby:"Plain penne with a little soft chicken and a pinch of cheese." },

  { id: 106, name: "Turkey & Rice Stuffed Cabbage Skillet", time: "30 min", protein: "3 lbs ground turkey", emoji: "\uD83E\uDD6C", tags: ["turkey","rice"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"green cabbage",qty:"1 head",aisle:"Produce"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Chop cabbage into bite-size pieces. Mince garlic.","Brown turkey in olive oil over medium-high 6 min until no pink remains (165F). Add garlic and paprika, cook 1 min.","Add chopped cabbage; cook 6 min until wilted and tender.","Stir in diced tomatoes and tomato sauce, 1 tsp salt. Simmer 5 min.","Fold in the cooked rice and warm through.","Serve hot."], baby:"Soft cabbage, rice and turkey mashed together.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 107, name: "Garlic Parmesan Chicken Tenders & Fries", time: "30 min", protein: "3 lbs chicken tenders", emoji: "\uD83C\uDF5F", tags: ["chicken","potato"], ingredients: [{item:"chicken tenders",qty:"3 lbs",aisle:"Proteins"},{item:"frozen fries",qty:"1 bag (32 oz)",aisle:"Frozen"},{item:"breadcrumbs",qty:"2 cups",aisle:"Grains"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"flour",qty:"1 cup",aisle:"Pantry"},{item:"garlic powder",qty:"1 tbsp",aisle:"Pantry"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Preheat oven to 425F. Pop the fries in on a sheet pan, then start the next step right away — they'll cook while you work (about 20 min).","Set up breading: flour with 1 tsp salt, 3 beaten eggs, and breadcrumbs mixed with 3/4 cup parmesan and garlic powder.","Dredge tenders in flour, then egg, then the parmesan breadcrumbs.","Heat a large skillet with a thin layer of oil over medium. Cook tenders 3-4 min per side until golden and 165F.","Melt butter with minced garlic; toss the cooked tenders in the garlic butter and remaining parmesan.","Flip the fries halfway through their bake.","Serve tenders and fries together."], baby:"Plain soft fries and chicken without the crispy coating.", quick:"Short on time? Use skip the breading and pan-sear plain (saves ~10 min)." },

  { id: 108, name: "Beef Taco Stuffed Potatoes", time: "35 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD54", tags: ["beef","potato"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"russet potatoes",qty:"6 large",aisle:"Produce"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"}], steps:["Scrub potatoes, pierce each a few times, microwave 10-12 min until soft (or bake at 400F for 45 min if you have time). While they cook, jump to the next step.","Brown ground beef over medium-high 7 min. Drain fat.","Stir in taco seasoning, 1/4 cup water, and drained black beans; simmer 3 min.","Split the cooked potatoes open and fluff the insides with a fork.","Load each potato with taco beef, cheese, a spoon of salsa and sour cream.","Serve hot."], baby:"Plain fluffy potato inside with a little cheese.", quick:"Short on time? frozen fries or microwave the potatoes (saves ~15 min)." },

  { id: 109, name: "Chicken Broccoli Alfredo Bake", time: "35 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD66", tags: ["chicken","pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"penne",qty:"1 lb",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"alfredo sauce",qty:"2 jars (15 oz each)",aisle:"Canned"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 375F. Bring a pot of salted water to a boil. Once water is on, jump ahead.","Cook penne per package (about 11 min), adding broccoli florets for the last 3 min. Drain.","Dice chicken, cook in olive oil with minced garlic over medium-high 6-7 min until 165F.","Combine pasta, broccoli, chicken, and both jars of alfredo in a 9x13 dish. Stir in 1 cup cheese.","Top with the remaining cheese.","Bake 18 min until bubbly and golden.","Rest 5 min, then serve."], baby:"Soft penne and broccoli, lightly sauced.", quick:"Short on time? Use skip the oven — stir the cheese in on the stovetop." },

  { id: 110, name: "Steak & Pepper Rice Skillet", time: "25 min", protein: "3 lbs steak", emoji: "\uD83E\uDD69", tags: ["steak","rice"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"soy sauce",qty:"1/4 cup",aisle:"Pantry"},{item:"beef broth",qty:"1 cup",aisle:"Canned"},{item:"cornstarch",qty:"1 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Slice steak thin against the grain and slice bell peppers.","Heat olive oil over high; sear steak 2-3 min until browned. Remove to a plate.","Add peppers and minced garlic; cook 4 min until crisp-tender.","Whisk soy sauce, beef broth, and cornstarch; pour in and simmer 2 min until glossy.","Return steak, toss to coat, warm 1 min.","Serve over rice."], baby:"Soft rice with finely chopped pepper (steak is chewy — offer a tiny soft piece if ready).", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 111, name: "Turkey Tetrazzini", time: "40 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF5D", tags: ["turkey","pasta"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"spaghetti",qty:"1 lb",aisle:"Grains"},{item:"mushrooms",qty:"12 oz",aisle:"Produce"},{item:"cream of chicken",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"peas",qty:"1 cup",aisle:"Frozen"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Preheat oven to 375F. Bring a pot of salted water to a boil. Once water is on, jump ahead.","Break spaghetti in half, cook per package (about 9 min), then drain.","Brown turkey in butter over medium-high 6 min until no pink remains (165F). Add sliced mushrooms, cook 4 min.","Stir in cream of chicken, chicken broth, peas, and 1 cup cheese. Simmer 2 min.","Fold in the drained spaghetti, season with 1/2 tsp salt and 1/2 tsp pepper.","Transfer to a 9x13 dish, top with remaining cheese.","Bake 20 min until golden and bubbly.","Rest 5 min, then serve."], baby:"Soft spaghetti with peas, a little sauce.", quick:"Short on time? Use skip the oven — stir the cheese in on the stovetop." },

  { id: 112, name: "Chicken Quesadilla Pie", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDDC0", tags: ["chicken","tortilla"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"large tortillas",qty:"6",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 400F. Start prepping while it heats.","Dice chicken and peppers. Cook chicken in olive oil 6-7 min until 165F, add peppers and taco seasoning with 1/4 cup water; simmer 2 min until 165F. Stir in drained beans.","Lightly oil a springform or deep pie dish. Lay a tortilla on the bottom.","Layer: chicken mix, cheese, tortilla. Repeat until you've stacked 6 tortillas, ending with cheese.","Bake 18 min until the top is golden and cheese melts.","Let set 5 min, then slice into wedges like a pie.","Serve with salsa."], baby:"Soft center wedge with chicken and cheese, no crispy top.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 113, name: "Beef & Bean Chili Mac", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF36\uFE0F", tags: ["beef","pasta"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"macaroni",qty:"1 lb",aisle:"Grains"},{item:"kidney beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"chili seasoning packet",qty:"1 packet (1.25 oz)",aisle:"Pantry"},{item:"chili powder",qty:"2 tbsp",aisle:"Pantry",optional:true},{item:"cumin",qty:"1 tsp",aisle:"Pantry",optional:true},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Brown ground beef with minced garlic over medium-high 7 min. Drain fat.","Stir in the chili seasoning packet (or 2 tbsp chili powder + 1 tsp cumin + 1 tsp salt).","Add diced tomatoes, tomato sauce, drained kidney beans, and 2 cups water. Bring to a simmer.","Stir in the dry macaroni, cover, and simmer 12 min until the pasta is tender, stirring once or twice. While it simmers, grate cheese if needed.","Stir in 1 cup cheese until melted and creamy.","Top bowls with the remaining cheese.","Serve hot."], baby:"Soft macaroni with a little beef, scoop before it's spicy.", quick:"Short on time? simmer just 10 min — it's done when everything's hot." },

  { id: 114, name: "Chicken Cordon Bleu Bake", time: "40 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDDC0", tags: ["chicken","potato"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"deli turkey",qty:"12 slices",aisle:"Proteins"},{item:"swiss cheese",qty:"12 slices",aisle:"Dairy"},{item:"breadcrumbs",qty:"1.5 cups",aisle:"Grains"},{item:"dijon",qty:"3 tbsp",aisle:"Pantry"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 400F. Toss halved baby potatoes with olive oil, 1 tsp salt; spread on a sheet pan. The oven takes ~7 min — get the chicken ready while it heats.","Butterfly chicken breasts and pound thin. Season with 1/2 tsp salt.","Layer turkey and swiss on each, roll up, and place seam-down in a baking dish.","Brush rolls with dijon, then press melted butter-soaked breadcrumbs on top.","Put both the chicken dish and potato pan in the oven. Bake 25 min until chicken is 165F and crumbs are golden.","Flip potatoes once halfway through.","Slice rolls into pinwheels and serve with potatoes."], baby:"Soft potato pieces and plain chicken from the center.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min) and skip the oven — stir the cheese in on the stovetop." },

  { id: 115, name: "Ground Beef Gyros with Tzatziki", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD59", tags: ["beef","bread"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"pita bread",qty:"8",aisle:"Grains"},{item:"greek yogurt",qty:"1.5 cups",aisle:"Dairy"},{item:"cucumber",qty:"1",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"tomato",qty:"2",aisle:"Produce"},{item:"oregano",qty:"1 tbsp",aisle:"Pantry"},{item:"lemon",qty:"1",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Make tzatziki: grate cucumber, squeeze dry, mix with greek yogurt, 1 minced garlic clove, juice of half a lemon, 1/2 tsp salt. Chill while you cook.","Mix ground beef with 2 minced garlic cloves, oregano, 1 tsp salt, 1/2 tsp pepper.","Heat olive oil over medium-high; brown the beef 7-8 min, breaking into crumbles.","Warm pitas in a dry skillet 30 sec per side, or wrap in foil in a low oven.","Dice tomato.","Fill each pita with beef, tomato, and a generous spoon of tzatziki.","Serve right away."], baby:"Soft pita pieces, plain beef crumbles, and a little plain yogurt." },

  { id: 116, name: "Chicken & Dumplings", time: "40 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF72", tags: ["chicken","bread"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"biscuit dough",qty:"1 can (16 oz) (8)",aisle:"Dairy"},{item:"chicken broth",qty:"6 cups",aisle:"Canned"},{item:"carrots",qty:"4",aisle:"Produce"},{item:"celery",qty:"3 stalks",aisle:"Produce"},{item:"peas",qty:"1 cup",aisle:"Frozen"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"flour",qty:"1/3 cup",aisle:"Pantry"},{item:"heavy cream",qty:"1/2 cup",aisle:"Dairy"}], steps:["Dice carrots and celery. In a large pot, melt butter and cook the veggies 5 min.","Sprinkle in flour, stir 1 min. Slowly whisk in chicken broth until smooth.","Add diced chicken; simmer 12 min until chicken is cooked through and 165F.","Stir in peas and heavy cream, season with 1 tsp salt, 1/2 tsp pepper.","Tear biscuit dough into chunks and drop on top of the simmering stew.","Cover and simmer 12 min until dumplings are puffed and cooked through (don't peek too early).","Ladle into bowls and serve."], baby:"Soft dumpling pieces, shredded chicken, and carrot — cooled.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 117, name: "Beef Birria-Style Tacos", time: "40 min", protein: "3 lbs beef", emoji: "\uD83C\uDF2E", tags: ["beef","tortilla"], ingredients: [{item:"beef chuck",qty:"3 lbs",aisle:"Proteins"},{item:"corn tortillas",qty:"12",aisle:"Grains"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"beef broth",qty:"3 cups",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"chili powder",qty:"2 tbsp",aisle:"Pantry"},{item:"cumin",qty:"1 tbsp",aisle:"Pantry"},{item:"oregano",qty:"1 tsp",aisle:"Pantry"}], steps:["Cut beef into chunks, season with 1 tsp salt. Sear in a hot pot 5 min until browned.","Add minced garlic, chili powder, cumin, oregano; stir 1 min until fragrant.","Pour in diced tomatoes and beef broth. Cover and simmer hard 25 min until beef shreds easily. While it simmers, prep your cheese and tortillas.","Shred the beef in the pot, keeping the broth (consomé) for dipping.","Dip each tortilla in the broth, fill with beef and cheese, and crisp in a hot skillet 2 min per side until the cheese melts.","Serve with small bowls of warm consomé for dipping."], baby:"Soft shredded beef and plain warm tortilla pieces (skip the crisped dip).", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },

  { id: 118, name: "Chicken Caprese Pasta", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF45", tags: ["chicken","pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"penne",qty:"1 lb",aisle:"Grains"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"fresh mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"basil",qty:"1 bunch",aisle:"Produce"},{item:"balsamic glaze",qty:"1 bottle (8 oz)",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"}], steps:["Bring a pot of salted water to a boil for the penne. Once water is on, jump to the next step.","Dice chicken; cook in olive oil with minced garlic over medium-high 6-7 min until 165F.","Cook penne per package (about 11 min), then drain, saving 1/2 cup pasta water.","Halve cherry tomatoes; add to the chicken skillet and cook 3 min until they soften.","Toss in the pasta, a splash of pasta water, 1/2 tsp salt. Remove from heat.","Fold in torn mozzarella and basil so the cheese just starts to melt.","Plate and drizzle with balsamic glaze."], baby:"Soft penne, a little chicken, and small bits of mozzarella." },

  { id: 119, name: "Turkey Shepherd's Pie Skillet", time: "30 min", protein: "3 lbs ground turkey", emoji: "\uD83E\uDD67", tags: ["turkey","potato"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"peas",qty:"1.5 cups",aisle:"Frozen"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"beef broth",qty:"1 cup",aisle:"Canned"},{item:"flour",qty:"2 tbsp",aisle:"Pantry"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy"}], steps:["Peel and cube potatoes; boil 15 min until fork-tender. While potatoes boil, jump to the next step.","Dice carrots. Brown turkey in an oven-safe skillet over medium-high 6 min until no pink remains (165F). Add carrots, cook 4 min.","Sprinkle flour over the turkey, stir 1 min. Add beef broth, peas, corn; simmer 4 min until thick. Season with 1 tsp salt.","Drain potatoes, mash with butter, milk, 1/2 tsp salt.","Spread mashed potatoes over the turkey mixture, top with cheese.","Broil 4 min until the top is golden (watch closely).","Serve hot."], baby:"Soft mashed potato and turkey-veg filling, cooled.", quick:"Short on time? Use microwave the potatoes 8 min instead of boiling and instant mashed potatoes (saves ~15 min)." },

  { id: 120, name: "Chicken Tinga Tostadas", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF2E", tags: ["chicken","tortilla"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"tostada shells",qty:"12",aisle:"Grains"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"chipotle in adobo",qty:"2 tbsp",aisle:"Canned"},{item:"refried beans",qty:"1 can (16 oz)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"garlic",qty:"2 cloves",aisle:"Produce"}], steps:["Boil chicken breasts in salted water 15 min until 165F. While they cook, jump to the next step.","Blend diced tomatoes with chipotle and garlic into a smooth sauce.","Shred the cooked chicken with two forks.","Simmer the chicken in the tomato-chipotle sauce 5 min until saucy. Season with 1/2 tsp salt.","Warm refried beans and spread on each tostada shell.","Top with tinga chicken, cheese, shredded lettuce, and a dollop of sour cream.","Serve right away."], baby:"Soft beans and plain shredded chicken (set aside before adding chipotle), no crunchy shell.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },

  { id: 121, name: "Beef & Mushroom Rice Pilaf Skillet", time: "30 min", protein: "3 lbs beef", emoji: "\uD83C\uDF44", tags: ["beef","rice"], ingredients: [{item:"beef sirloin",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"mushrooms",qty:"12 oz",aisle:"Produce"},{item:"beef broth",qty:"3 cups",aisle:"Canned"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"parsley",qty:"1 bunch",aisle:"Produce"}], steps:["Slice beef thin and slice mushrooms; dice carrots.","Melt butter in a deep skillet over medium-high; sear beef 3 min, remove to a plate.","Add mushrooms, carrots, and minced garlic; cook 5 min.","Stir in the dry rice, toasting 1 min. Add beef broth and 1 tsp salt.","Cover and simmer 18 min until rice is tender and liquid absorbed. While it simmers, chop parsley.","Fold the beef back in along with parsley; rest 2 min.","Fluff and serve."], baby:"Soft rice and carrot, finely chopped.", quick:"Short on time? microwave rice pouches (saves ~15 min)." },

  { id: 122, name: "Chicken Florentine", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD6C", tags: ["chicken","pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"fettuccine",qty:"1 lb",aisle:"Grains"},{item:"spinach",qty:"6 cups",aisle:"Produce"},{item:"heavy cream",qty:"1.5 cups",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"flour",qty:"1/2 cup",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Bring a pot of salted water to a boil for the fettuccine. Once water is on, jump ahead.","Pound chicken thin, season with 1/2 tsp salt, dredge lightly in flour.","Heat olive oil over medium-high; cook chicken 4-5 min per side until 165F. Remove and slice.","Cook fettuccine per package (about 11 min), then drain.","In the same skillet, cook minced garlic 30 sec. Add heavy cream and parmesan; simmer 3 min.","Stir in spinach until wilted, 2 min. Season with 1/2 tsp salt.","Toss pasta in the sauce, top with sliced chicken."], baby:"Soft fettuccine with a little cream sauce and chopped spinach." },

  { id: 123, name: "Sloppy Joe Baked Potatoes", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD54", tags: ["beef","potato"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"russet potatoes",qty:"6 large",aisle:"Produce"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"ketchup",qty:"1/4 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"soy sauce",qty:"1 tbsp",aisle:"Pantry"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"}], steps:["Scrub and pierce potatoes; microwave 10-12 min until soft. While they cook, jump to the next step.","Dice bell pepper. Brown ground beef with the pepper over medium-high 7 min. Drain fat.","Stir in tomato sauce, ketchup, brown sugar, soy sauce, 1/2 tsp salt. Simmer 5 min until thick.","Split the cooked potatoes and fluff the insides.","Top each with sloppy joe beef and shredded cheese.","Serve hot."], baby:"Plain fluffy potato and a little plain beef.", quick:"Short on time? assemble with no-cook layers and broil 5 min instead of a full bake." },

  { id: 124, name: "Chicken Sausage & Peppers Pasta", time: "25 min", protein: "3 lbs chicken sausage", emoji: "\uD83C\uDF36\uFE0F", tags: ["chicken","pasta"], ingredients: [{item:"chicken sausage",qty:"3 lbs",aisle:"Proteins"},{item:"rotini",qty:"1 lb",aisle:"Grains"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"marinara",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Bring a pot of salted water to a boil for the rotini. Once water is on, jump to the next step.","Slice chicken sausage into coins and slice bell peppers.","Heat olive oil over medium-high; brown sausage 5 min. Add peppers and minced garlic; cook 5 min.","Cook rotini per package (about 9 min), then drain.","Stir marinara into the sausage skillet; simmer 3 min.","Toss in the pasta and parmesan.","Serve hot."], baby:"Soft pasta and small pieces of sausage and pepper." },

  { id: 125, name: "Beef Stir-Fry Lettuce Cups", time: "20 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD6C", tags: ["beef","rice", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"butter lettuce",qty:"2 heads",aisle:"Produce"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"water chestnuts",qty:"1 can (8 oz)",aisle:"Canned"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"hoisin",qty:"1/4 cup",aisle:"Pantry"},{item:"soy sauce",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Mince garlic and ginger; grate carrots; drain and chop water chestnuts.","Brown ground beef over medium-high 6 min. Drain fat.","Add garlic, ginger, carrots, water chestnuts; cook 3 min.","Stir in hoisin and soy sauce; simmer 2 min until glossy.","Separate lettuce leaves into cups.","Serve the beef with rice, spooned into lettuce cups at the table."], baby:"Soft rice and a little plain beef (skip the sauce-heavy part and lettuce).", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 126, name: "Chicken Pot Pie Pasta", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD67", tags: ["chicken","pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"egg noodles",qty:"1 lb",aisle:"Grains"},{item:"cream of chicken",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"mixed vegetables",qty:"3 cups",aisle:"Frozen"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"}], steps:["Bring a pot of salted water to a boil for the noodles. Once water is on, jump to the next step.","Dice chicken; cook in butter over medium-high 6-7 min until 165F.","Cook egg noodles per package (about 8 min), then drain.","To the chicken, add cream of chicken, chicken broth, frozen mixed veggies, garlic powder. Simmer 5 min.","Fold in the noodles, season with 1/2 tsp salt and 1/2 tsp pepper.","Warm through 2 min.","Serve hot."], baby:"Soft noodles, chopped veggies and chicken in a little sauce.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },

  { id: 127, name: "Steak Quesadilla Burgers", time: "20 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF54", tags: ["beef","tortilla", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"large tortillas",qty:"8",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"steak seasoning",qty:"1 bottle (3 oz)",aisle:"Pantry"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Slice bell pepper thin. Mix ground beef with 2 tbsp steak seasoning; form into 8 thin patties.","Heat a skillet over medium-high; cook patties 3-4 min per side until 160F. Add peppers to the pan to soften.","Place a tortilla in a clean buttered skillet, sprinkle cheese on half.","Add a patty and peppers, fold the tortilla over, and cook 2 min per side until crisp and the cheese melts.","Repeat for the rest.","Cut each quesadilla burger in half and serve."], baby:"Plain crumbled patty and soft tortilla pieces, no crispy edges." },

  { id: 128, name: "Chicken & Rice Soup", time: "35 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF5A", tags: ["chicken","rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"1 cup",aisle:"Grains"},{item:"chicken broth",qty:"8 cups",aisle:"Canned"},{item:"carrots",qty:"4",aisle:"Produce"},{item:"celery",qty:"3 stalks",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"},{item:"parsley",qty:"1 bunch",aisle:"Produce"}], steps:["Dice carrots and celery; mince garlic. Melt butter in a large pot and cook the veggies 5 min.","Add chicken broth and whole chicken breasts; bring to a boil.","Add the rice, reduce to a simmer, cook 18 min until rice is tender and chicken is 165F. While it simmers, chop parsley.","Remove chicken, shred, and return to the pot.","Season with 1 tsp salt, 1/2 tsp pepper, stir in parsley.","Ladle into bowls and serve."], baby:"Soft rice, carrot and shredded chicken, cooled, with a little broth.", quick:"Short on time? simmer just 10 min — it's done when everything's hot." },

  { id: 129, name: "Beef Empanada Bake", time: "35 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD5F", tags: ["beef","bread"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"crescent dough",qty:"2 cans (8 oz each)",aisle:"Dairy"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"egg",qty:"1",aisle:"Dairy"},{item:"garlic",qty:"2 cloves",aisle:"Produce"}], steps:["Preheat oven to 375F. Start prepping while it heats.","Dice bell pepper. Brown ground beef with the pepper and minced garlic over medium-high 7 min. Drain fat.","Stir in taco seasoning, drained diced tomatoes, 1/4 cup water; simmer 3 min.","Press 1 can crescent dough into the bottom of a greased 9x13 dish, sealing seams.","Spread the beef over the dough, top with cheese, then cover with the second can of dough.","Brush the top with beaten egg. Bake 22 min until golden.","Cool 5 min, then cut into squares."], baby:"Soft inside filling with a little soft dough, no browned top.", quick:"Short on time? Use skip the oven — stir the cheese in on the stovetop." },

  { id: 130, name: "Chicken Suya Skewers & Rice", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF62", tags: ["chicken","rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"peanuts",qty:"1 cup",aisle:"Pantry"},{item:"paprika",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tbsp",aisle:"Pantry"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Blitz or finely crush peanuts; mix with paprika, garlic powder, grated ginger, 1 tsp salt to make suya spice.","Cut chicken into chunks; toss with olive oil and most of the suya spice. Thread onto skewers with bell pepper chunks.","Heat a grill pan or skillet over medium-high; cook skewers 4 min per side until 165F and charred.","Sprinkle with the remaining suya spice.","Serve skewers over rice."], baby:"Soft rice and a plain chunk of chicken (no spice rub — set aside before seasoning).", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 131, name: "Turkey Stroganoff", time: "30 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF44", tags: ["turkey","pasta"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"egg noodles",qty:"1 lb",aisle:"Grains"},{item:"mushrooms",qty:"16 oz",aisle:"Produce"},{item:"beef broth",qty:"2 cups",aisle:"Canned"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"flour",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Bring a pot of salted water to a boil for the noodles. Once water is on, jump to the next step.","Slice mushrooms; mince garlic. Brown turkey in butter over medium-high 6 min until no pink remains (165F).","Add mushrooms and garlic; cook 5 min until softened.","Sprinkle flour over, stir 1 min. Whisk in beef broth; simmer 4 min until thick.","Cook egg noodles per package (about 8 min), then drain.","Lower heat, stir in sour cream (don't boil). Season with 1 tsp salt, 1/2 tsp pepper.","Serve the stroganoff over noodles."], baby:"Soft noodles with a little turkey and sauce.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },

  { id: 132, name: "Chicken Adobo & Rice", time: "35 min", protein: "3 lbs chicken thighs", emoji: "\uD83C\uDF5A", tags: ["chicken","rice"], ingredients: [{item:"chicken thighs",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"vinegar",qty:"1/3 cup",aisle:"Pantry"},{item:"garlic",qty:"6 cloves",aisle:"Produce"},{item:"bay leaves",qty:"3",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Sear chicken thighs in olive oil over medium-high 3 min per side until browned.","Add minced garlic, cook 1 min. Pour in soy sauce, vinegar, brown sugar, bay leaves, and 1 cup water.","Simmer uncovered 18 min until chicken is 175F and the sauce reduces to a glaze. Flip thighs halfway.","Discard bay leaves.","Serve the chicken and sauce over rice."], baby:"Soft rice and a little shredded chicken, rinsed of the salty sauce.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 133, name: "Philly Cheesesteak Skillet", time: "20 min", protein: "3 lbs steak", emoji: "\uD83E\uDDC0", tags: ["steak","bread", "quick"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"hoagie rolls",qty:"6",aisle:"Grains"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"mushrooms",qty:"8 oz",aisle:"Produce"},{item:"provolone",qty:"8 slices",aisle:"Dairy"},{item:"garlic",qty:"2 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Slice steak thin against the grain; slice peppers and mushrooms.","Heat olive oil over high; sear steak 3 min until browned. Remove to a plate.","Add peppers, mushrooms, minced garlic; cook 5 min until soft.","Return steak, season with 1 tsp salt, 1/2 tsp pepper. Lay provolone over the top and cover 1 min to melt.","Split and lightly toast hoagie rolls.","Pile the cheesy steak into the rolls and serve."], baby:"Soft roll pieces and a tiny bit of finely chopped steak and pepper." },

  { id: 134, name: "Chicken Divan", time: "40 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD66", tags: ["chicken","rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"cream of chicken",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"mayo",qty:"1/2 cup",aisle:"Pantry"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Preheat oven to 375F. Cook rice per package (about 18 min). While rice cooks, jump ahead.","Dice chicken and cook in a skillet over medium-high 6-7 min until 165F.","Steam broccoli florets 4 min until bright green.","Mix cream of chicken, mayo, 1 cup cheese, 1/2 tsp salt.","In a 9x13 dish, layer rice, broccoli, chicken, then the sauce. Top with remaining cheese and buttered breadcrumbs.","Bake 18 min until golden and bubbly.","Rest 5 min, then serve."], baby:"Soft rice, broccoli and chicken with a little sauce.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 135, name: "Beef Picadillo & Rice", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5A", tags: ["beef","rice"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"raisins",qty:"1/2 cup",aisle:"Pantry"},{item:"green olives",qty:"1/2 cup",aisle:"Canned"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"cumin",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Dice bell pepper; mince garlic. Brown ground beef with the pepper and garlic over medium-high 7 min. Drain fat.","Stir in cumin, diced tomatoes, raisins, chopped olives, 1/2 tsp salt.","Simmer 8 min until thick and the flavors meld.","Taste and adjust salt.","Serve the picadillo over rice."], baby:"Soft rice and a little plain beef (skip olives and raisins for choking safety).", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 136, name: "Chicken Parmesan Pasta Bake", time: "40 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF45", tags: ["chicken","pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"ziti",qty:"1 lb",aisle:"Grains"},{item:"marinara",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"shredded mozzarella",qty:"3 cups",aisle:"Dairy"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 375F. Bring a pot of salted water to a boil. Once water is on, jump ahead.","Cook ziti per package (about 11 min), then drain.","Dice chicken; cook in olive oil over medium-high 6-7 min until 165F. Season with italian seasoning.","Mix ziti, chicken, and both jars of marinara in a 9x13 dish. Stir in 1.5 cups cheese.","Top with remaining cheese, then breadcrumbs mixed with parmesan.","Bake 20 min until golden and bubbly.","Rest 5 min, then serve."], baby:"Soft ziti with a little chicken and sauce.", quick:"Short on time? Use skip the oven — stir the cheese in on the stovetop." },

  { id: 137, name: "Turkey Albondigas Soup", time: "35 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF72", tags: ["turkey","rice"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1/2 cup",aisle:"Grains"},{item:"chicken broth",qty:"8 cups",aisle:"Canned"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"zucchini",qty:"2",aisle:"Produce"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"cumin",qty:"1 tsp",aisle:"Pantry"},{item:"egg",qty:"1",aisle:"Dairy"}], steps:["Mix ground turkey with uncooked rice, 1 egg, minced garlic, cumin, 1 tsp salt. Roll into small meatballs.","Dice carrots and zucchini.","Bring chicken broth and diced tomatoes to a boil in a large pot.","Gently drop in the meatballs; simmer 10 min.","Add carrots and zucchini; simmer 12 min until meatballs are cooked through (165F) and rice is tender.","Season to taste with salt.","Ladle into bowls and serve."], baby:"One soft meatball broken up, with soft carrot and a little broth.", quick:"Short on time? Use frozen meatballs (saves ~10 min)." },

  { id: 138, name: "Chicken Bacon Ranch Bake", time: "40 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDDC0", tags: ["chicken","potato"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"bacon",qty:"8 slices",aisle:"Proteins"},{item:"ranch dressing",qty:"1 cup",aisle:"Pantry"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 400F. Halve baby potatoes, toss with olive oil and 1 tsp salt, spread on a sheet pan. The oven takes ~7 min — prep while it heats.","Roast potatoes 15 min to give them a head start.","Dice chicken; toss with ranch and garlic powder.","Cook bacon in a skillet until crisp, then crumble.","Push potatoes aside, add chicken to the pan; bake 15 more min until chicken is 165F.","Top with cheese and crumbled bacon; bake 5 min until melted.","Serve hot."], baby:"Soft potato and plain chicken, no bacon.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 139, name: "Beef Lo Mein", time: "25 min", protein: "3 lbs steak", emoji: "\uD83C\uDF5C", tags: ["steak","pasta"], ingredients: [{item:"flank steak",qty:"3 lbs",aisle:"Proteins"},{item:"lo mein noodles",qty:"1 lb",aisle:"Grains"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"hoisin",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Bring a pot of water to a boil for the noodles. Once water is on, jump to the next step.","Slice steak thin against the grain; slice broccoli, carrots, and pepper.","Cook noodles per package (about 5 min), drain and toss with a little sesame oil.","Heat sesame oil in a wok over high; sear steak 2-3 min, remove to a plate.","Stir-fry the vegetables and minced garlic 4 min until crisp-tender.","Add soy sauce, hoisin, the noodles, and steak; toss 2 min to coat.","Serve hot."], baby:"Soft noodles and chopped soft carrot (steak may be chewy)." },

  { id: 140, name: "Chicken Cheesesteak Stuffed Peppers", time: "35 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDED1", tags: ["chicken","rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bell peppers",qty:"6 large",aisle:"Produce"},{item:"white rice",qty:"1 cup",aisle:"Grains"},{item:"provolone",qty:"8 slices",aisle:"Dairy"},{item:"mushrooms",qty:"8 oz",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 375F. Cook rice per package (about 18 min). While rice cooks, jump ahead.","Halve bell peppers and remove seeds; place cut-side up in a baking dish.","Dice chicken; slice mushrooms. Cook chicken in olive oil with garlic and mushrooms over medium-high 7 min until 165F.","Mix the chicken with the cooked rice, 1 tsp salt.","Fill each pepper half with the chicken-rice mix; top with torn provolone.","Bake 18 min until peppers soften and cheese melts.","Serve hot."], baby:"Soft rice-and-chicken filling scooped from a pepper, cooled.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 141, name: "Beef Burrito Skillet", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF2F", tags: ["beef","rice"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"large tortillas",qty:"6",aisle:"Grains"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Brown ground beef over medium-high 7 min. Drain fat. Stir in taco seasoning and 1/4 cup water.","Add drained black beans, diced tomatoes, corn; simmer 4 min.","Fold in the cooked rice.","Top with cheese and cover 2 min to melt.","Warm tortillas. Scoop the skillet filling into tortillas at the table, or serve as bowls.","Serve hot."], baby:"Soft rice, beans and a little beef (no seasoning-heavy scoop).", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 142, name: "Chicken Schnitzel & Potato Salad", time: "35 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF57", tags: ["chicken","potato"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"breadcrumbs",qty:"2 cups",aisle:"Grains"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"flour",qty:"1 cup",aisle:"Pantry"},{item:"lemon",qty:"1",aisle:"Produce"},{item:"dijon",qty:"2 tbsp",aisle:"Pantry"},{item:"mayo",qty:"1/3 cup",aisle:"Pantry"},{item:"olive oil",qty:"1/2 cup",aisle:"Pantry"}], steps:["Boil baby potatoes 15 min until fork-tender. While potatoes boil, jump to the next step.","Pound chicken thin. Set up breading: flour with 1 tsp salt, 3 beaten eggs, breadcrumbs.","Dredge each cutlet in flour, then egg, then breadcrumbs.","Heat olive oil in a skillet over medium; fry cutlets 3-4 min per side until golden and 165F. Drain on paper towels.","Drain potatoes, halve, and toss with mayo, dijon, juice of half a lemon, 1/2 tsp salt.","Serve schnitzel with lemon wedges and the potato salad."], baby:"Soft potato pieces and plain chicken from the center.", quick:"Short on time? Use microwave the potatoes 8 min instead of boiling and skip the breading and pan-sear plain (saves ~10 min)." },

  { id: 143, name: "Turkey Enchilada Rice Skillet", time: "30 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF36\uFE0F", tags: ["turkey","rice"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"enchilada sauce",qty:"2 cans (10 oz each)",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"garlic",qty:"2 cloves",aisle:"Produce"}], steps:["Brown turkey with minced garlic over medium-high 6 min until no pink remains (165F) in a deep skillet.","Stir in the dry rice, toasting 1 min.","Add enchilada sauce and 1.5 cups water; bring to a simmer.","Cover and simmer 18 min until rice is tender. While it simmers, drain the beans and corn.","Fold in black beans and corn; warm through.","Top with cheese, cover 2 min to melt.","Serve hot."], baby:"Soft rice with beans and turkey, scooped before too saucy.", quick:"Short on time? microwave rice pouches (saves ~15 min)." },

  { id: 144, name: "Beef & Broccoli Noodle Bowls", time: "25 min", protein: "3 lbs steak", emoji: "\uD83E\uDD66", tags: ["steak","pasta"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"udon noodles",qty:"1 lb",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"cornstarch",qty:"1 tbsp",aisle:"Pantry"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Bring a pot of water to a boil for the udon. Once water is on, jump to the next step.","Slice steak thin; cut broccoli into florets; mince garlic and ginger.","Cook udon per package (about 4 min), then drain.","Heat sesame oil over high; sear steak 2-3 min, remove. Stir-fry broccoli, garlic, ginger 4 min.","Whisk soy sauce, brown sugar, cornstarch, 1/2 cup water; add and simmer 2 min until glossy.","Toss in steak and noodles to coat.","Serve in bowls."], baby:"Soft udon and steamed broccoli, chopped small." },

  { id: 145, name: "Chicken Milanese & Arugula", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD57", tags: ["chicken","bread"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"breadcrumbs",qty:"2 cups",aisle:"Grains"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"flour",qty:"1 cup",aisle:"Pantry"},{item:"arugula",qty:"5 oz",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"lemon",qty:"1",aisle:"Produce"},{item:"olive oil",qty:"1/2 cup",aisle:"Pantry"}], steps:["Pound chicken thin. Set up breading: flour with 1 tsp salt, 3 beaten eggs, breadcrumbs mixed with parmesan.","Dredge each cutlet in flour, then egg, then the parmesan crumbs.","Heat olive oil in a skillet over medium; fry cutlets 3-4 min per side until golden and 165F. Drain on paper towels.","Halve cherry tomatoes; toss with arugula, juice of half a lemon, a drizzle of olive oil, 1/4 tsp salt.","Plate each cutlet and top with a handful of the arugula salad.","Serve with lemon wedges."], baby:"Plain chicken from the center, no crispy coating or salad dressing.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min) and skip the breading and pan-sear plain (saves ~10 min)." },

  { id: 146, name: "Ground Beef Goulash Skillet", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5C", tags: ["beef","pasta"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"macaroni",qty:"1 lb",aisle:"Grains"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"shredded cheddar",qty:"1.5 cups",aisle:"Dairy"}], steps:["Dice bell pepper; mince garlic. Brown ground beef with the pepper and garlic over medium-high 7 min. Drain fat.","Stir in italian seasoning, diced tomatoes, tomato sauce, and 2 cups water. Bring to a simmer.","Add the dry macaroni, cover, and simmer 12 min until tender, stirring occasionally. While it simmers, grate cheese.","Stir in 1 cup cheese until creamy.","Top with the remaining cheese.","Serve hot."], baby:"Soft macaroni with a little beef and sauce.", quick:"Short on time? simmer just 10 min — it's done when everything's hot." },

  { id: 147, name: "Chicken Katsu & Rice", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF5B", tags: ["chicken","rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"panko breadcrumbs",qty:"2 cups",aisle:"Grains"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"flour",qty:"1 cup",aisle:"Pantry"},{item:"tonkatsu sauce",qty:"1 bottle (11 oz)",aisle:"Pantry"},{item:"cabbage",qty:"1/2 head",aisle:"Produce"},{item:"olive oil",qty:"1/2 cup",aisle:"Pantry"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Pound chicken thin. Set up breading: flour with 1 tsp salt, 3 beaten eggs, panko.","Dredge each cutlet in flour, then egg, then panko, pressing to coat.","Heat olive oil in a skillet over medium; fry cutlets 3-4 min per side until golden and 165F. Drain.","Thinly shred cabbage.","Slice the katsu into strips. Serve over rice with shredded cabbage and a drizzle of tonkatsu sauce."], baby:"Soft rice and plain chicken from the center, no sauce or coating.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 148, name: "Beef & Cabbage Stir-Fry", time: "20 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD6C", tags: ["beef","rice", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"green cabbage",qty:"1 head",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"soy sauce",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (about 18 min). While rice cooks, jump to the next step.","Shred cabbage and carrots; mince garlic and ginger.","Brown ground beef in sesame oil over medium-high 6 min. Drain fat.","Add garlic, ginger, cabbage, carrots; stir-fry 5 min until the cabbage wilts.","Pour in soy sauce; toss 1 min.","Serve over rice."], baby:"Soft rice with finely chopped cabbage and a little beef.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 149, name: "Chicken Pesto Flatbreads", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDED3", tags: ["chicken","bread"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"naan",qty:"6",aisle:"Grains"},{item:"pesto",qty:"1 jar (6 oz)",aisle:"Canned"},{item:"fresh mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 425F. Start prepping while it heats.","Dice chicken; cook in olive oil over medium-high 6-7 min until 165F. Season with 1/2 tsp salt.","Place naan on baking sheets; spread each with pesto.","Top with chicken, torn mozzarella, halved cherry tomatoes, and parmesan.","Bake 10 min until the cheese melts and edges crisp.","Slice and serve."], baby:"Soft naan torn into pieces with a little plain chicken and mozzarella.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 150, name: "Turkey Taco Stuffed Sweet Potatoes", time: "35 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF60", tags: ["turkey","potato"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"sweet potatoes",qty:"6",aisle:"Produce"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Scrub and pierce sweet potatoes; microwave 10-12 min until soft (or bake at 400F for 45 min). While they cook, jump to the next step.","Brown ground turkey over medium-high 6 min until no pink remains (165F).","Stir in taco seasoning, 1/4 cup water, drained black beans, and corn; simmer 4 min.","Split the cooked sweet potatoes and fluff the insides.","Load each with taco turkey, cheese, and a dollop of sour cream.","Serve hot."], baby:"Plain soft sweet potato inside with a little plain turkey.", quick:"Short on time? frozen fries or microwave the potatoes (saves ~15 min)." },
{ id: 151, name: "Cajun Chicken & Dirty Rice", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF36\uFE0F", tags: ["chicken","rice","cajun"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"cajun seasoning",qty:"1 bottle (3 oz)",aisle:"Pantry"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"celery",qty:"3 stalks",aisle:"Produce"},{item:"chicken broth",qty:"3 cups",aisle:"Canned"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Dice chicken, peppers, celery. Mince garlic.","Heat oil over medium-high. Cook chicken with 2 tbsp cajun seasoning 6-7 min until 165F. Remove.","Cook peppers, celery, garlic 4 min in the same pan.","Add dry rice, toast 1 min. Pour in broth. Cover, simmer 18 min. While it simmers, rest the chicken.","Fold chicken back in. Fluff and serve."], baby:"Plain rice and chicken set aside before seasoning.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 152, name: "Beef Queso Rice Bowls", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDDC0", tags: ["beef","rice","mexican"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"queso dip",qty:"1 jar (15 oz)",aisle:"Canned"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"tortilla chips",qty:"1 bag (13 oz)",aisle:"Grains"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Brown beef 7 min until no pink remains. Drain. Stir in taco seasoning + 1/4 cup water.","Add corn and drained beans. Warm 3 min.","Warm queso per jar directions.","Build bowls: rice, beef, drizzle of queso, crushed chips on top."], baby:"Rice, beans, plain beef. No chips.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 153, name: "Greek Chicken Rice Bowls", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD57", tags: ["chicken","rice","greek"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"cucumber",qty:"2",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"feta",qty:"1 cup",aisle:"Dairy"},{item:"greek yogurt",qty:"1 cup",aisle:"Dairy"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"oregano",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Dice chicken. Toss with olive oil, oregano, minced garlic, juice of 1 lemon, 1 tsp salt.","Cook chicken over medium-high 7 min until 165F.","Dice cucumber, halve tomatoes. Mix yogurt with juice of 1/2 lemon and a pinch of salt.","Build bowls: rice, chicken, cucumber, tomatoes, feta, yogurt sauce."], baby:"Rice, plain chicken, soft cucumber bits.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 154, name: "Tex-Mex Beef Skillet Nachos", time: "20 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDDC0", tags: ["beef","tortilla","mexican", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"tortilla chips",qty:"1 large bag (13 oz)",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Brown beef 7 min until no pink remains. Drain. Add taco seasoning + 1/4 cup water. Stir in drained beans.","Preheat broiler.","Layer chips on a sheet pan. Top with beef and cheese.","Broil 3 min until cheese melts. Watch closely.","Top with salsa and sour cream. Serve from the pan."], baby:"Plain beef and beans, no chips." },

  { id: 155, name: "Chicken Alfredo Stuffed Shells", time: "40 min", protein: "3 lbs chicken breast", emoji: "\uD83D\uDC1A", tags: ["chicken","pasta","italian"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"jumbo pasta shells",qty:"1 box (12 oz)",aisle:"Grains"},{item:"alfredo sauce",qty:"2 jars (15 oz each)",aisle:"Canned"},{item:"ricotta",qty:"1.5 cups",aisle:"Dairy"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"spinach",qty:"3 cups",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Preheat oven 375F. Boil shells 9 min. Once water is on, jump ahead.","Dice chicken. Cook with garlic in oil 7 min until 165F.","Wilt spinach into the chicken 2 min.","Mix chicken, ricotta, 1 cup cheese.","Spread 1 jar alfredo in a 9x13. Stuff shells, arrange, top with second jar and remaining cheese.","Bake 20 min until bubbly. Rest 5 min."], baby:"One shell mashed — soft pasta, chicken, ricotta.", quick:"Short on time? Use skip the oven — stir the cheese in on the stovetop." },

  { id: 156, name: "Honey BBQ Meatball Bowls", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF56", tags: ["beef","rice"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"bbq sauce",qty:"1 bottle (18 oz)",aisle:"Pantry"},{item:"honey",qty:"3 tbsp",aisle:"Pantry"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"corn",qty:"2 cups",aisle:"Frozen"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Mix beef, breadcrumbs, eggs, garlic powder, 1 tsp salt. Roll into meatballs.","Brown meatballs in a skillet 8-10 min, turning, until 160F.","Warm corn in microwave.","Mix bbq sauce + honey. Toss meatballs to coat.","Serve over rice with corn."], baby:"Plain meatball broken up, rice, soft corn.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and frozen meatballs (saves ~10 min)." },

  { id: 157, name: "Chicken Burrito Skillet Mac", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF2F", tags: ["chicken","pasta","mexican"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"macaroni",qty:"1 lb",aisle:"Grains"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"chicken broth",qty:"2 cups",aisle:"Canned"}], steps:["Dice chicken. Brown over medium-high 6 min until no pink remains (165F).","Add taco seasoning, tomatoes, drained beans, broth, and dry macaroni.","Cover, simmer 12 min until pasta is tender, stirring twice.","Stir in 1 cup cheese. Top with the rest of the cheese, cover 2 min to melt.","Serve hot."], baby:"Soft macaroni, chicken, beans.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 158, name: "Steak Burrito Bowls", time: "25 min", protein: "3 lbs steak", emoji: "\uD83E\uDD69", tags: ["steak","rice","mexican"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"fajita seasoning",qty:"1 packet",aisle:"Pantry"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"shredded Mexican blend",qty:"1.5 cups",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"lime",qty:"1",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Slice steak thin. Toss with fajita seasoning.","Sear in oil over high 3-4 min until browned and cooked to your liking.","Warm beans and corn.","Build bowls: rice, steak, beans, corn, cheese, salsa, squeeze of lime."], baby:"Rice, beans, soft corn. Tiny soft steak piece if ready.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 159, name: "Creamy Tuscan Chicken & Pasta", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF45", tags: ["chicken","pasta","italian"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"penne",qty:"1 lb",aisle:"Grains"},{item:"sun-dried tomatoes",qty:"1 jar (8 oz)",aisle:"Canned"},{item:"spinach",qty:"4 cups",aisle:"Produce"},{item:"heavy cream",qty:"1.5 cups",aisle:"Dairy"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Boil water for penne. Once water is on, jump ahead.","Dice chicken. Cook in oil 7 min until 165F. Remove.","Cook penne per package (11 min).","Saute garlic and chopped sun-dried tomatoes 2 min. Add cream and parmesan, simmer 3 min.","Wilt in spinach. Return chicken. Toss with pasta."], baby:"Plain penne, chicken, chopped spinach.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },

  { id: 160, name: "Turkey Ranch Burgers & Corn", time: "25 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF54", tags: ["turkey","bread"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"burger buns",qty:"8",aisle:"Grains"},{item:"ranch seasoning packet",qty:"1 packet",aisle:"Pantry"},{item:"shredded cheddar",qty:"1.5 cups",aisle:"Dairy"},{item:"corn on the cob",qty:"6 ears",aisle:"Produce"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Boil corn 8 min. While corn cooks, jump ahead.","Mix turkey with ranch packet. Form 8 patties.","Cook patties 4-5 min per side until 165F.","Top with cheese, cover 1 min to melt.","Butter the corn. Build burgers with lettuce."], baby:"Plain patty crumbles, corn cut off the cob, soft bun." },

  { id: 161, name: "Beef Ramen Stir-Fry", time: "20 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF5C", tags: ["beef","pasta","asian", "quick"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"ramen noodles",qty:"6 packs",aisle:"Grains"},{item:"frozen stir-fry vegetables",qty:"1 bag (16 oz)",aisle:"Frozen"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Boil water. Cook ramen 3 min (toss the flavor packets). Drain. While water heats, prep the veggies.","Brown beef in sesame oil 6 min until no pink remains. Drain.","Add garlic, ginger, frozen veggies. Stir-fry 4 min.","Whisk soy sauce + brown sugar. Pour in.","Toss in noodles. Serve hot."], baby:"Soft noodles and veggie bits, little beef." },

  { id: 162, name: "Chicken Pot Sticker Rice Plates", time: "25 min", protein: "3 lbs ground chicken", emoji: "\uD83E\uDD5F", tags: ["chicken","rice","asian"], ingredients: [{item:"ground chicken",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"cabbage",qty:"1/2 head",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"soy sauce",qty:"1/4 cup",aisle:"Pantry"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Shred cabbage and carrots. Mince garlic and ginger.","Brown chicken in sesame oil 6 min until no pink remains (165F).","Add veggies, garlic, ginger. Cook 5 min.","Add soy sauce. Toss 1 min. Serve over rice — tastes like pot sticker filling."], baby:"Rice with soft cabbage and chicken.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 163, name: "Baked Chicken Taquitos", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF2E", tags: ["chicken","tortilla","mexican"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"corn tortillas",qty:"16",aisle:"Grains"},{item:"shredded Mexican blend",qty:"1 cup",aisle:"Dairy"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"cream cheese",qty:"4 oz",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Preheat oven 425F. Boil chicken 15 min until 165F. While it cooks, jump ahead.","Shred chicken. Mix with taco seasoning, cream cheese, 1 cup shredded cheese.","Warm tortillas so they roll without cracking.","Fill each with chicken mix, roll tight, place seam-down on a sheet pan. Brush with oil.","Bake 15 min until crisp. Serve with salsa."], baby:"Soft filling from inside, warm tortilla pieces.", quick:"Short on time? assemble with no-cook layers and broil 5 min instead of a full bake." },

  { id: 164, name: "Steak Bites & Garlic Butter Potatoes", time: "30 min", protein: "3 lbs steak", emoji: "\uD83E\uDDC8", tags: ["steak","potato"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"baby potatoes",qty:"2.5 lbs",aisle:"Produce"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"garlic",qty:"6 cloves",aisle:"Produce"},{item:"steak seasoning",qty:"1 bottle (3 oz)",aisle:"Pantry"},{item:"parsley",qty:"1 bunch",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Halve potatoes. Boil 12 min until just tender. While potatoes boil, jump ahead.","Cut steak into bite-size cubes. Toss with steak seasoning.","Drain potatoes. Brown them in butter + oil 5 min until golden. Remove.","Sear steak bites over high 2-3 min until browned outside, pink inside. Don't crowd the pan.","Add 3 tbsp butter and minced garlic. Toss 1 min.","Return potatoes, toss with chopped parsley."], baby:"Soft potato pieces. Tiny soft steak bite if ready.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },

  { id: 165, name: "Chicken Enchilada Soup", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF72", tags: ["chicken","rice","mexican"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"enchilada sauce",qty:"2 cans (10 oz each)",aisle:"Canned"},{item:"chicken broth",qty:"6 cups",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"white rice",qty:"3/4 cup",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"tortilla chips",qty:"1 bag (13 oz)",aisle:"Grains"}], steps:["Add broth, enchilada sauce, and whole chicken breasts to a pot. Boil.","Add rice. Simmer 18 min until chicken is 165F and rice is tender. While it simmers, drain beans.","Shred chicken, return to pot.","Stir in beans and corn. Warm 3 min.","Serve topped with cheese and crushed chips."], baby:"Soft rice, beans, shredded chicken, cooled. No chips.", quick:"Short on time? simmer just 10 min — it's done when everything's hot." },

  { id: 166, name: "Beef Kofta Plates & Rice", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF62", tags: ["beef","rice","middle-eastern"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"greek yogurt",qty:"1 cup",aisle:"Dairy"},{item:"cucumber",qty:"1",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"parsley",qty:"1 bunch",aisle:"Produce"},{item:"lemon",qty:"1",aisle:"Produce"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Mix beef with cumin, paprika, minced garlic, chopped parsley, 1 tsp salt.","Form into small logs (koftas).","Cook over medium-high 4 min per side until 160F.","Mix yogurt with juice of 1/2 lemon. Dice cucumber, halve tomatoes.","Plate: rice, koftas, cucumber, tomatoes, yogurt sauce."], baby:"Rice, plain kofta broken up, soft cucumber.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 167, name: "Chicken Hibachi & Fried Rice", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF5A", tags: ["chicken","rice","japanese"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"zucchini",qty:"2",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"sesame oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Dice chicken, zucchini, carrots.","Cook chicken in sesame oil + 2 tbsp butter over high 7 min until 165F. Splash with soy. Remove.","Stir-fry veggies 4 min. Remove.","Scramble eggs in the pan. Add rice, 2 tbsp butter, soy sauce. Fry 3 min.","Serve chicken and veggies over the fried rice."], baby:"Soft rice with egg, chicken, soft zucchini.", quick:"Short on time? Use microwave rice pouches (saves ~15 min) and rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 168, name: "Turkey Pesto Meatball Subs", time: "30 min", protein: "3 lbs ground turkey", emoji: "\uD83E\uDD56", tags: ["turkey","bread","italian"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"hoagie rolls",qty:"8",aisle:"Grains"},{item:"pesto",qty:"1 jar (6 oz)",aisle:"Canned"},{item:"marinara",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"fresh mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"}], steps:["Preheat broiler. Mix turkey, breadcrumbs, eggs, parmesan, 3 tbsp pesto, 1 tsp salt.","Roll into meatballs. Brown in a skillet 8-10 min, turning, until 165F.","Add marinara, simmer 5 min.","Split rolls, fill with meatballs and sauce, top with mozzarella.","Broil 2 min until cheese melts. Watch closely."], baby:"One meatball broken up, soft bread pieces.", quick:"Short on time? Use frozen meatballs (saves ~10 min)." },

  { id: 169, name: "Beef Tostada Stacks", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF2E", tags: ["beef","tortilla","mexican"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"tostada shells",qty:"12",aisle:"Grains"},{item:"refried beans",qty:"1 can (16 oz)",aisle:"Canned"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"}], steps:["Brown beef 7 min until no pink remains. Drain. Add taco seasoning + 1/4 cup water.","Warm refried beans.","Shred lettuce.","Build stacks: shell, beans, beef, cheese, lettuce, sour cream, salsa.","Serve 2 per person."], baby:"Soft beans and plain beef, no shell." },

  { id: 170, name: "Chicken Parmesan Wraps", time: "20 min", protein: "3 lbs chicken tenders", emoji: "\uD83C\uDF2F", tags: ["chicken","tortilla","italian", "quick"], ingredients: [{item:"chicken tenders",qty:"3 lbs",aisle:"Proteins"},{item:"large tortillas",qty:"8",aisle:"Grains"},{item:"marinara",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"breadcrumbs",qty:"1.5 cups",aisle:"Grains"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"flour",qty:"1 cup",aisle:"Pantry"},{item:"olive oil",qty:"1/2 cup",aisle:"Pantry"}], steps:["Bread tenders: flour, beaten egg, breadcrumbs.","Pan-fry in oil 3-4 min per side until golden and 165F.","Warm marinara.","Build wraps: tortilla, tenders, marinara, cheese. Roll tight.","Toast wraps seam-down in a dry pan 2 min per side to seal."], baby:"Plain chicken from inside, soft tortilla pieces." },

  { id: 171, name: "Steak Teriyaki Skewers & Rice", time: "30 min", protein: "3 lbs steak", emoji: "\uD83C\uDF62", tags: ["steak","rice","japanese"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"teriyaki sauce",qty:"1 bottle (15 oz)",aisle:"Pantry"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"zucchini",qty:"1",aisle:"Produce"},{item:"sesame seeds",qty:"2 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Cube steak, peppers, zucchini. Thread onto skewers.","Brush with oil and half the teriyaki.","Cook on a grill pan over medium-high 4 min per side until steak is browned and cooked through.","Brush with more teriyaki, sprinkle sesame seeds.","Serve over rice."], baby:"Rice and soft zucchini. Steak is chewy — tiny piece only.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 172, name: "Buffalo Chicken Mac & Cheese", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDDC0", tags: ["chicken","pasta"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"macaroni",qty:"1 lb",aisle:"Grains"},{item:"shredded cheddar",qty:"3 cups",aisle:"Dairy"},{item:"buffalo sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"ranch dressing",qty:"1/2 cup",aisle:"Pantry"},{item:"milk",qty:"1 cup",aisle:"Dairy"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"flour",qty:"3 tbsp",aisle:"Pantry"}], steps:["Boil water for macaroni. Once water is on, jump ahead.","Dice chicken. Cook 7 min until 165F. Toss with buffalo sauce.","Cook macaroni per package (8 min). Drain.","Melt butter, whisk in flour 1 min. Add milk, simmer 2 min. Stir in cheese until smooth.","Fold in macaroni and chicken. Drizzle with ranch.","Keep baby's portion aside before the buffalo toss."], baby:"Plain mac and cheese with plain chicken — set aside before buffalo sauce.", quick:"Short on time? prep everything before you turn on the heat — it goes twice as fast." },

  { id: 173, name: "Turkey Fried Rice", time: "20 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF5A", tags: ["turkey","rice","asian", "quick"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"1.5 cups",aisle:"Grains"},{item:"eggs",qty:"4",aisle:"Dairy"},{item:"peas",qty:"1 cup",aisle:"Frozen"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"sesame oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Cook rice per package (18 min). While rice cooks, jump ahead.","Dice carrots. Brown turkey in sesame oil 6 min until no pink remains (165F).","Add carrots, garlic. Cook 3 min.","Push to one side. Scramble eggs on the other.","Add rice, peas, soy sauce. Fry 3 min, tossing."], baby:"Soft rice with egg, peas, turkey.", quick:"Short on time? Use microwave rice pouches (saves ~15 min)." },

  { id: 174, name: "Beef French Dip Sandwiches", time: "30 min", protein: "3 lbs beef", emoji: "\uD83E\uDD56", tags: ["beef","bread"], ingredients: [{item:"deli roast beef",qty:"3 lbs",aisle:"Proteins"},{item:"hoagie rolls",qty:"8",aisle:"Grains"},{item:"beef broth",qty:"4 cups",aisle:"Canned"},{item:"provolone",qty:"8 slices",aisle:"Dairy"},{item:"soy sauce",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Simmer broth with soy sauce and smashed garlic 10 min. While it simmers, jump ahead.","Butter and toast the rolls under the broiler 2 min.","Dip roast beef into the hot broth 30 sec to warm (it is already fully cooked).","Pile beef on rolls, top with provolone.","Broil 1 min to melt. Serve with cups of broth for dipping."], baby:"Soft bread and finely chopped warm beef.", quick:"Short on time? Use instant mashed potatoes (saves ~15 min)." },

  { id: 175, name: "Chicken Ranch Crunch Wraps", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF2F", tags: ["chicken","tortilla"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"large tortillas",qty:"8",aisle:"Grains"},{item:"tostada shells",qty:"8",aisle:"Grains"},{item:"ranch dressing",qty:"3/4 cup",aisle:"Pantry"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Dice chicken. Cook in oil 7 min until 165F. Toss with 1/2 cup ranch.","Shred lettuce.","Build: tortilla, chicken, cheese, tostada shell, sour cream, lettuce. Fold edges in around the shell.","Toast fold-side down in a dry pan 2-3 min per side until golden and sealed.","Serve hot."], baby:"Plain chicken and soft tortilla, no crunchy shell.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },
// PIZZA NIGHT
  { id: 176, name: "Homemade Chicken Pizzas", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF55", tags: ["chicken","bread","italian"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"pizza dough",qty:"2 balls",aisle:"Dairy"},{item:"pizza sauce",qty:"1 jar (14 oz)",aisle:"Canned"},{item:"shredded mozzarella",qty:"4 cups",aisle:"Dairy"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 475F with a sheet pan inside. Start prepping while it heats.","Dice chicken. Cook in oil 7 min until 165F. Season with italian seasoning.","Stretch dough into 2 pizzas on parchment.","Top with sauce, cheese, chicken, sliced pepper.","Slide onto the hot pan. Bake 12-14 min until crust is golden.","Rest 3 min, slice."], baby:"Soft center slice, cut small.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min) and pre-baked crusts or naan (saves ~10 min)." },

  { id: 177, name: "Beef Calzones", time: "35 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD5F", tags: ["beef","bread","italian"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"pizza dough",qty:"2 balls",aisle:"Dairy"},{item:"marinara",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"ricotta",qty:"1.5 cups",aisle:"Dairy"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"egg",qty:"1",aisle:"Dairy"}], steps:["Preheat oven to 425F. Start prepping while it heats.","Brown beef 7 min until no pink remains. Drain. Add italian seasoning and 1/2 cup marinara.","Divide dough into 6 pieces. Roll each into a circle.","Fill half of each circle with beef, ricotta, mozzarella. Fold and crimp edges.","Brush with beaten egg. Cut a small vent slit.","Bake 18 min until golden. Serve with warm marinara for dipping."], baby:"Soft inside filling, cooled.", quick:"Short on time? Use pre-baked crusts or naan (saves ~10 min)." },

  { id: 178, name: "French Bread Pizzas", time: "20 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF55", tags: ["turkey","bread","italian","quick"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"french bread",qty:"2 loaves (1 loaf each)",aisle:"Grains"},{item:"pizza sauce",qty:"1 jar (14 oz)",aisle:"Canned"},{item:"shredded mozzarella",qty:"3 cups",aisle:"Dairy"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Preheat broiler. Split loaves lengthwise, place cut-side up on a sheet pan.","Brown turkey in oil 6 min until no pink remains (165F). Season with italian seasoning.","Toast bread under broiler 2 min.","Top with sauce, turkey, cheese.","Broil 3 min until bubbly. Watch closely.","Slice and serve."], baby:"Soft bread center with a little cheese and turkey." },

  { id: 179, name: "Pizza Pasta Bake", time: "35 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF55", tags: ["beef","pasta","italian"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"rotini",qty:"1 lb",aisle:"Grains"},{item:"pizza sauce",qty:"2 jars (14 oz each)",aisle:"Canned"},{item:"shredded mozzarella",qty:"3 cups",aisle:"Dairy"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"}], steps:["Preheat oven to 375F. Boil water for rotini. Once water is on, jump ahead.","Cook rotini per package (9 min). Drain.","Brown beef with diced pepper 7 min until no pink remains. Drain. Add italian seasoning.","Mix pasta, beef, pizza sauce, 1.5 cups cheese in a 9x13 dish.","Top with remaining cheese. Bake 15 min until bubbly.","Rest 5 min."], baby:"Soft pasta with sauce and beef.", quick:"Short on time? assemble with no-cook layers and broil 5 min instead of a full bake." },

  // MELTS & PANINIS
  { id: 180, name: "Classic Patty Melts", time: "25 min", protein: "3 lbs ground beef", emoji: "\uD83E\uDD6A", tags: ["beef","bread"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"rye or sourdough bread",qty:"16 slices",aisle:"Grains"},{item:"swiss cheese",qty:"16 slices",aisle:"Dairy"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"soy sauce",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"}], steps:["Mix beef with soy sauce, garlic powder, 1 tsp salt. Form 8 thin oval patties.","Cook patties 3-4 min per side until 160F. Set aside.","Butter one side of each bread slice.","Build: bread butter-down, swiss, patty, swiss, bread butter-up.","Grill in a skillet 3 min per side until golden and melty.","Cut in half, serve hot."], baby:"Plain patty crumbles and soft bread center." },

  { id: 181, name: "Chicken Bacon Ranch Melts", time: "25 min", protein: "3 lbs chicken breast", emoji: "\uD83E\uDD6A", tags: ["chicken","bread"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"sourdough bread",qty:"16 slices (1 loaf)",aisle:"Grains"},{item:"bacon",qty:"8 slices",aisle:"Proteins"},{item:"cheddar slices",qty:"16",aisle:"Dairy"},{item:"ranch dressing",qty:"1/2 cup",aisle:"Pantry"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"}], steps:["Slice chicken thin. Cook 6 min until 165F.","Crisp bacon in the same pan.","Butter one side of each bread slice. Spread ranch inside.","Build: bread, cheddar, chicken, bacon, cheddar, bread.","Grill 3 min per side until golden and melty.","Cut in half."], baby:"Plain chicken and soft bread, no bacon.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 182, name: "Steak & Cheese Paninis", time: "25 min", protein: "3 lbs steak", emoji: "\uD83E\uDD6A", tags: ["steak","bread"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"ciabatta rolls",qty:"8",aisle:"Grains"},{item:"provolone",qty:"16 slices",aisle:"Dairy"},{item:"bell pepper",qty:"1",aisle:"Produce"},{item:"garlic",qty:"2 cloves",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"}], steps:["Slice steak thin. Sear in oil over high 2-3 min. Remove.","Cook sliced pepper and garlic 4 min.","Split rolls. Butter the outsides.","Fill: provolone, steak, peppers, provolone.","Press in a skillet with a heavy pan on top, 3 min per side.","Serve hot."], baby:"Soft bread, tiny soft steak bits." },

  { id: 183, name: "Turkey Pesto Paninis", time: "20 min", protein: "3 lbs deli turkey", emoji: "\uD83E\uDD6A", tags: ["turkey","bread","italian","quick"], ingredients: [{item:"deli turkey",qty:"3 lbs",aisle:"Proteins"},{item:"sourdough bread",qty:"16 slices (1 loaf)",aisle:"Grains"},{item:"pesto",qty:"1 jar (6 oz)",aisle:"Canned"},{item:"fresh mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"tomato",qty:"2",aisle:"Produce"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"}], steps:["Butter one side of each bread slice. Spread pesto inside.","Build: bread, turkey, mozzarella, tomato slices, bread.","Grill in a skillet 3 min per side, pressing with a spatula, until golden.","Cut in half, serve warm."], baby:"Soft bread, turkey bits, mozzarella." },

  // SOUPS
  { id: 184, name: "Italian Wedding Soup", time: "35 min", protein: "3 lbs ground turkey", emoji: "\uD83C\uDF72", tags: ["turkey","pasta","italian"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"chicken broth",qty:"10 cups",aisle:"Canned"},{item:"orzo or acini pasta",qty:"1 cup",aisle:"Grains"},{item:"spinach",qty:"4 cups",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"},{item:"breadcrumbs",qty:"3/4 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Mix turkey, breadcrumbs, eggs, 1/2 cup parmesan, minced garlic, 1 tsp salt. Roll small meatballs.","Bring broth to a boil with diced carrots.","Drop in meatballs. Simmer 10 min.","Add pasta. Simmer 9 min until tender and meatballs hit 165F.","Stir in spinach until wilted.","Serve with parmesan on top."], baby:"One meatball broken up, soft pasta, carrot.", quick:"Short on time? Use frozen meatballs (saves ~10 min)." },

  { id: 185, name: "Cheeseburger Soup", time: "35 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF72", tags: ["beef","potato"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"potatoes",qty:"2 lbs",aisle:"Produce"},{item:"chicken broth",qty:"6 cups",aisle:"Canned"},{item:"shredded cheddar",qty:"3 cups",aisle:"Dairy"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"celery",qty:"2 stalks",aisle:"Produce"},{item:"milk",qty:"1.5 cups",aisle:"Dairy"},{item:"flour",qty:"1/4 cup",aisle:"Pantry"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"}], steps:["Brown beef 7 min until no pink remains. Drain, set aside.","Cook diced carrots and celery in butter 4 min.","Add broth and cubed potatoes. Simmer 12 min until potatoes are soft.","Whisk flour into milk. Stir in, simmer 3 min to thicken.","Return beef. Stir in cheese until melted.","Season with 1 tsp salt. Serve."], baby:"Soft potato, carrot, beef — cooled.", quick:"Short on time? simmer just 10 min — it's done when everything's hot." },

  { id: 186, name: "Chicken Gnocchi Soup", time: "30 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF72", tags: ["chicken","potato","italian"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"gnocchi",qty:"2 lbs",aisle:"Grains"},{item:"chicken broth",qty:"6 cups",aisle:"Canned"},{item:"heavy cream",qty:"1.5 cups",aisle:"Dairy"},{item:"spinach",qty:"3 cups",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"flour",qty:"3 tbsp",aisle:"Pantry"}], steps:["Dice chicken. Cook in butter 6-7 min until 165F. Remove.","Cook shredded carrots and garlic 3 min. Stir in flour 1 min.","Add broth slowly, whisking. Bring to a simmer.","Add gnocchi. Simmer 4 min until they float.","Stir in cream, spinach, and chicken. Warm 3 min.","Season with 1 tsp salt."], baby:"Soft gnocchi pieces, chicken, spinach — cooled.", quick:"Short on time? Use rotisserie chicken instead of cooking breasts (saves ~10 min)." },

  { id: 187, name: "Taco Soup", time: "30 min", protein: "3 lbs ground beef", emoji: "\uD83C\uDF72", tags: ["beef","rice","mexican"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"beef broth",qty:"4 cups",aisle:"Canned"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1.5 cups",aisle:"Frozen"},{item:"taco seasoning",qty:"1 packet",aisle:"Pantry"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"tortilla chips",qty:"1 bag (13 oz)",aisle:"Grains"}], steps:["Brown beef 7 min until no pink remains. Drain.","Add taco seasoning, broth, tomatoes, drained beans, corn.","Simmer 15 min. While it simmers, set out toppings.","Ladle into bowls.","Top with cheese, sour cream, crushed chips."], baby:"Beans, corn, beef from the pot — cooled, no chips.", quick:"Short on time? simmer just 10 min — it's done when everything's hot." },

  { id: 188, name: "Creamy Chicken Wild Rice Soup", time: "40 min", protein: "3 lbs chicken breast", emoji: "\uD83C\uDF72", tags: ["chicken","rice"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"wild rice blend",qty:"1.5 cups",aisle:"Grains"},{item:"chicken broth",qty:"8 cups",aisle:"Canned"},{item:"heavy cream",qty:"1 cup",aisle:"Dairy"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"celery",qty:"3 stalks",aisle:"Produce"},{item:"flour",qty:"1/4 cup",aisle:"Pantry"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Cook diced carrots, celery, garlic in butter 5 min.","Add broth, rice, and whole chicken breasts. Boil, then simmer 25 min. While it simmers, clean up.","Remove chicken, shred, return to pot.","Whisk flour into cream. Stir in, simmer 3 min to thicken.","Season with 1 tsp salt."], baby:"Soft rice, carrot, shredded chicken — cooled.", quick:"Short on time? simmer just 10 min — it's done when everything's hot and cut the simmer in half — thinner sauce but same taste." },
  { id: 189, name: "Crockpot Pot Roast, Potatoes & Carrots", time: "15 min", slow: "LOW 8-10 hrs", protein: "3 lbs chuck roast", emoji: "\ud83e\udd69", tags: ["beef","potato","crockpot"], ingredients: [{item:"chuck roast",qty:"3 lbs",aisle:"Proteins"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"carrots",qty:"5",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"beef broth",qty:"1 cup",aisle:"Canned"},{item:"tomato paste",qty:"2 tbsp",aisle:"Canned"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"}], steps:["Pat the roast dry and rub all over with 1 1/2 tsp salt and 1 tsp pepper.","Halve the baby potatoes and cut carrots into 2-inch pieces. Put them in the bottom of a 6-qt slow cooker \u2014 veggies cook slower than meat, so they go under it.","Set the roast on top. Stir broth, tomato paste, minced garlic, and thyme together and pour over.","Cover and cook on LOW 8-10 hours (or HIGH 5-6 hours) until the beef pulls apart with a fork (about 200\u00b0F inside). Don't lift the lid \u2014 each peek adds ~20 min.","Move beef and veggies to a platter. Pour the juices into a small pot, stir in 2 tbsp cornstarch mixed with 2 tbsp cold water, and simmer 3 min until thick.","Shred the beef with two forks and serve with the gravy."], baby:"Soft carrot coins, squished potato, and tiny shreds of beef \u2014 cooled, no gravy.", quick:"Short on time? Cut the roast into 4 chunks and cook on HIGH 5 hours (saves ~4 hrs)." },
  { id: 190, name: "Crockpot Beef Barbacoa Burrito Bowls", time: "15 min", slow: "LOW 8 hrs", protein: "3 lbs chuck roast", emoji: "\ud83c\udf2f", tags: ["beef","rice","mexican","crockpot"], ingredients: [{item:"chuck roast",qty:"3 lbs",aisle:"Proteins"},{item:"chipotle peppers in adobo",qty:"1 can (7 oz)",aisle:"Canned"},{item:"beef broth",qty:"1/2 cup",aisle:"Canned"},{item:"lime",qty:"2",aisle:"Produce"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"oregano",qty:"2 tsp",aisle:"Pantry"},{item:"apple cider vinegar",qty:"2 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"black beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"corn",qty:"2 cups",aisle:"Frozen"}], steps:["Trim big pieces of fat and cut the roast into 4 chunks. Season with 1 1/2 tsp salt.","In the slow cooker, mash 1 chipotle pepper (2 for more heat) with 1 tbsp adobo sauce. Stir in broth, juice of 2 limes, vinegar, minced garlic, cumin, and oregano.","Add the beef and turn to coat. Cover and cook on LOW 8 hours (or HIGH 4-5 hours) until it shreds easily.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Warm the drained black beans and corn in the microwave 3 min.","Shred the beef right in the juices and let it soak 10 min.","Build bowls: rice, beans, corn, barbacoa, cheese, and sour cream."], baby:"Plain rice, lightly mashed black beans, and tiny beef shreds from the edge (less chipotle).", quick:"Short on time? Cook on HIGH 4-5 hours (saves ~3 hrs)." },
  { id: 191, name: "Crockpot Italian Beef Sandwiches", time: "10 min", slow: "LOW 8-10 hrs", protein: "3 lbs chuck roast", emoji: "\ud83e\udd6a", tags: ["beef","bread","italian","crockpot"], ingredients: [{item:"chuck roast",qty:"3 lbs",aisle:"Proteins"},{item:"beef broth",qty:"2 cups",aisle:"Canned"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"red pepper flakes",qty:"1/4 tsp",aisle:"Pantry"},{item:"pepperoncini",qty:"1 jar (16 oz)",aisle:"Canned",optional:true},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"provolone",qty:"8 slices",aisle:"Dairy"},{item:"hoagie rolls",qty:"8",aisle:"Grains"}], steps:["Rub the roast with 1 1/2 tsp salt and 1 tsp pepper. Put it in the slow cooker.","Add broth, Italian seasoning, minced garlic, and pepper flakes. Optional: add 6 pepperoncini and 1/4 cup of their juice for tang.","Slice bell peppers into strips and lay them on top.","Cover and cook on LOW 8-10 hours (or HIGH 5-6 hours) until the beef shreds easily.","Shred the beef with two forks and let it soak in the juices 10 min.","Heat oven to broil. Split rolls, pile on beef and peppers, top with provolone, and broil 1-2 min until melted. Serve with juice for dipping."], baby:"Soft bread pieces dipped in juice, small beef shreds, and soft pepper strips \u2014 no pepperoncini.", quick:"Short on time? Cut the roast into 3 chunks and cook on HIGH 5 hours (saves ~4 hrs)." },
  { id: 192, name: "Crockpot Swiss Steak & Mashed Potatoes", time: "25 min", slow: "LOW 7-8 hrs", protein: "3 lbs round steak", emoji: "\ud83e\udd69", tags: ["steak","potato","crockpot"], ingredients: [{item:"round steak",qty:"3 lbs",aisle:"Proteins"},{item:"flour",qty:"1/2 cup",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"diced tomatoes",qty:"1 can (28 oz)",aisle:"Canned"},{item:"beef broth",qty:"1 cup",aisle:"Canned"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tsp",aisle:"Pantry"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"}], steps:["Cut the steak into 8 pieces. Mix flour with 1 1/2 tsp salt and 1 tsp pepper and coat each piece.","Heat oil in a big skillet over medium-high. Brown steak 2 min per side, in 2 batches. (Skip this to save 10 min \u2014 it's still tender, just less rich.)","Slice bell peppers into strips and put them in the slow cooker. Set the steak on top. Pour in tomatoes, broth, minced garlic, and Italian seasoning.","Cover and cook on LOW 7-8 hours (or HIGH 4 hours) until fork-tender.","About 30 min before serving, peel and cube potatoes. Boil in salted water 15-18 min until soft, drain, and mash with butter and milk.","Serve steak over mashed potatoes with plenty of tomato gravy."], baby:"Mashed potatoes, soft pepper strips, and tender steak cut into tiny pieces.", quick:"Short on time? Skip the browning and cook on HIGH 4 hours (saves ~3.5 hrs)." },
  { id: 193, name: "Crockpot Swedish Meatballs & Egg Noodles", time: "20 min", slow: "LOW 6 hrs", protein: "3 lbs ground beef", emoji: "\ud83c\udf5d", tags: ["beef","pasta","crockpot"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"beef broth",qty:"3 cups",aisle:"Canned"},{item:"cream of mushroom soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"egg noodles",qty:"1 lb",aisle:"Grains"},{item:"peas",qty:"2 cups",aisle:"Frozen"}], steps:["Mix beef, breadcrumbs, eggs, milk, garlic powder, and 1 1/2 tsp salt with your hands until just combined.","Roll into about 36 golf-ball meatballs (1 1/2 inch).","Whisk broth and cream of mushroom soup in the slow cooker. Add meatballs in an even layer \u2014 no browning needed.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until meatballs reach 160\u00b0F inside.","About 20 min before serving, boil egg noodles 7-8 min and drain. Microwave peas 3 min.","Stir 1 cup of hot gravy into the sour cream, then stir it back into the cooker (stops it from curdling). Serve meatballs and gravy over noodles with peas."], baby:"Short soft noodles, a meatball cut into small pieces, and squished peas \u2014 cooled.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 194, name: "Crockpot Mongolian Beef & Rice", time: "20 min", slow: "LOW 5 hrs", protein: "3 lbs flank steak", emoji: "\ud83c\udf5a", tags: ["steak","rice","chinese","crockpot"], ingredients: [{item:"flank steak",qty:"3 lbs",aisle:"Proteins"},{item:"cornstarch",qty:"1/2 cup",aisle:"Pantry"},{item:"soy sauce",qty:"3/4 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2/3 cup",aisle:"Pantry"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"sesame oil",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Slice the steak against the grain into thin 1/4-inch strips (15 min in the freezer first makes this easy).","Toss strips with cornstarch until coated, then put them in the slow cooker.","Whisk soy sauce, brown sugar, minced garlic, grated ginger, sesame oil, and 3/4 cup water. Pour over the beef and stir.","Cover and cook on LOW 5 hours (or HIGH 2 1/2 hours) until tender. Stir once halfway if you're home.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Stir the beef \u2014 the sauce thickens as it sits. Serve over rice with broccoli."], baby:"Rice, soft broccoli florets, and a few beef strips cut tiny (rinse off extra sauce).", quick:"Short on time? Cook on HIGH 2 1/2 hours (saves ~2.5 hrs)." },
  { id: 195, name: "Crockpot Hearty Beef Stew & Crusty Bread", time: "25 min", slow: "LOW 8 hrs", protein: "3 lbs beef stew meat", emoji: "\ud83c\udf72", tags: ["beef","bread","potato","crockpot"], ingredients: [{item:"beef stew meat",qty:"3 lbs",aisle:"Proteins"},{item:"flour",qty:"1/3 cup",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"potatoes",qty:"2 lbs",aisle:"Produce"},{item:"carrots",qty:"4",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"beef broth",qty:"4 cups",aisle:"Canned"},{item:"tomato paste",qty:"3 tbsp",aisle:"Canned"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"bay leaves",qty:"2",aisle:"Pantry"},{item:"peas",qty:"1 1/2 cups",aisle:"Frozen"},{item:"crusty bread",qty:"1 loaf",aisle:"Grains"}], steps:["Toss beef with flour, 1 1/2 tsp salt, and 1 tsp pepper.","Heat oil in a big skillet over medium-high. Brown beef 4-5 min in 2 batches (skip to save 10 min \u2014 the flour still thickens the stew).","Peel and cut potatoes into 1-inch cubes and slice carrots into thick coins. Put them in the slow cooker with the beef.","Whisk broth, tomato paste, minced garlic, and thyme. Pour over and tuck in bay leaves.","Cover and cook on LOW 8 hours (or HIGH 4-5 hours) until beef is fork-tender.","Remove bay leaves. Stir in frozen peas and let sit 5 min. Serve with warm crusty bread."], baby:"Soft potato and carrot pieces, squished peas, and tiny beef bits; bread strips for dipping.", quick:"Short on time? Skip browning and cook on HIGH 4-5 hours (saves ~3.5 hrs)." },
  { id: 196, name: "Crockpot Beef Tips & Gravy over Rice", time: "10 min", slow: "LOW 7-8 hrs", protein: "3 lbs beef stew meat", emoji: "\ud83c\udf5b", tags: ["beef","rice","crockpot"], ingredients: [{item:"beef stew meat",qty:"3 lbs",aisle:"Proteins"},{item:"cream of mushroom soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"beef broth",qty:"1 1/2 cups",aisle:"Canned"},{item:"mushrooms",qty:"8 oz",aisle:"Produce",optional:true},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Season beef with 1 tsp salt and 1 tsp pepper and put it in the slow cooker.","Whisk cream of mushroom soup, broth, minced garlic, thyme, and garlic powder. Pour over the beef. Optional: add sliced mushrooms (big slices are easy to pick out).","Cover and cook on LOW 7-8 hours (or HIGH 4 hours) until beef is tender.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Trim green beans and microwave with 2 tbsp water, covered, 5 min.","If gravy is thin, stir in 2 tbsp cornstarch mixed with 2 tbsp cold water and cook uncovered on HIGH 10 min.","Spoon beef tips and gravy over rice with green beans on the side."], baby:"Rice with a little gravy, soft green bean pieces, and beef cut tiny.", quick:"Short on time? Cook on HIGH 4 hours (saves ~3.5 hrs)." },
  { id: 197, name: "Crockpot Beef Chili & Cornbread", time: "20 min", slow: "LOW 6-8 hrs", protein: "3 lbs ground beef", emoji: "\ud83c\udf36\ufe0f", tags: ["beef","bread","mexican","crockpot"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"kidney beans",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"chili powder",qty:"3 tbsp",aisle:"Pantry"},{item:"cumin",qty:"1 tbsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"brown sugar",qty:"1 tbsp",aisle:"Pantry"},{item:"cornbread mix",qty:"2 boxes (8.5 oz each)",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"milk",qty:"2/3 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Brown beef in a big skillet over medium-high 8-10 min, breaking it up, until no pink remains. Drain the fat.","Dice bell peppers and mince garlic. Rinse and drain the beans.","Add beef, peppers, garlic, beans, tomatoes, tomato sauce, chili powder, cumin, paprika, brown sugar, and 1 1/2 tsp salt to the slow cooker. Stir.","Cover and cook on LOW 6-8 hours (or HIGH 3-4 hours).","About 30 min before serving, heat oven to 400\u00b0F. Mix cornbread batter with eggs and milk (per box), pour into a greased 9x13 pan, and bake 18-20 min until golden.","Serve chili topped with cheddar and sour cream, with cornbread on the side."], baby:"Mashed beans and beef crumbles from the top (rinsed if spicy), cornbread pieces.", quick:"Short on time? Cook on HIGH 3-4 hours (saves ~3 hrs)." },
  { id: 198, name: "Crockpot Steak Fajitas", time: "15 min", slow: "LOW 6 hrs", protein: "3 lbs flank steak", emoji: "\ud83c\udf2e", tags: ["steak","tortilla","mexican","crockpot"], ingredients: [{item:"flank steak",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"4",aisle:"Produce"},{item:"fajita seasoning",qty:"3 tbsp",aisle:"Pantry"},{item:"lime",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"diced tomatoes with green chiles",qty:"1 can (10 oz)",aisle:"Canned"},{item:"large tortillas",qty:"12",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"avocado",qty:"2",aisle:"Produce"}], steps:["Slice bell peppers into strips and put half in the slow cooker.","Cut steak into 3 pieces so it fits. Rub with fajita seasoning and lay on the peppers.","Top with the rest of the peppers, minced garlic, the can of tomatoes with chiles, and juice of 1 lime.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until the steak shreds or slices easily.","Slice or shred steak against the grain and stir back into the juices. Squeeze in the other lime.","Warm tortillas in a dry skillet 20 sec per side. Fill with steak, peppers, cheese, sour cream, and sliced avocado."], baby:"Soft pepper strips, shredded steak cut small, avocado slices, and tortilla strips with melted cheese.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 199, name: "Crockpot Beef Enchilada Soup", time: "20 min", slow: "LOW 6 hrs", protein: "3 lbs ground beef", emoji: "\ud83c\udf72", tags: ["beef","rice","mexican","crockpot"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"enchilada sauce",qty:"2 cans (10 oz each)",aisle:"Canned"},{item:"beef broth",qty:"4 cups",aisle:"Canned"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"2 cups",aisle:"Frozen"},{item:"diced tomatoes with green chiles",qty:"1 can (10 oz)",aisle:"Canned"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"white rice",qty:"1 cup",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"small tortillas",qty:"12",aisle:"Grains"}], steps:["Brown beef in a big skillet over medium-high 8-10 min until no pink remains. Drain the fat.","Dice bell peppers. Rinse and drain black beans.","Add beef, enchilada sauce, broth, beans, corn, tomatoes with chiles, peppers, cumin, garlic powder, and 1 tsp salt to the slow cooker.","Cover and cook on LOW 6 hours (or HIGH 3 hours).","In the last 45 min, switch to HIGH and stir in 1 cup uncooked rice. Cover until rice is tender.","Stir in 1 cup cheese until melted. Serve topped with the rest of the cheese and sour cream, with warm tortillas."], baby:"Soft rice, corn, and beef scooped from the soup and drained; tortilla strips with cheese.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 200, name: "Crockpot Butter Chicken & Rice", time: "15 min", slow: "LOW 6 hrs", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf5b", tags: ["chicken","rice","indian","crockpot"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"tomato sauce",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"garam masala",qty:"1 tbsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"cumin",qty:"1 tsp",aisle:"Pantry"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"heavy cream",qty:"1 cup",aisle:"Dairy"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"peas",qty:"2 cups",aisle:"Frozen"}], steps:["Use thawed chicken. Cut thighs into 2-inch pieces and put them in the slow cooker with 1 1/2 tsp salt.","Stir in tomato sauce, garam masala, paprika, cumin, grated ginger, and minced garlic.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until chicken is 175\u00b0F and tender.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Stir in butter and cream. Cover 10 more min until hot. Microwave peas 3 min.","Serve over rice with peas."], baby:"Rice with a little sauce, soft chicken pieces cut small, and squished peas.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 201, name: "Crockpot Salsa Chicken Tacos", time: "5 min", slow: "LOW 4-5 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf2e", tags: ["chicken","tortilla","mexican","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"taco seasoning",qty:"3 tbsp",aisle:"Pantry"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"corn tortillas",qty:"16",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"lime",qty:"2",aisle:"Produce"}], steps:["Use thawed chicken. Put breasts in the slow cooker and sprinkle both sides with taco seasoning.","Pour salsa over. Add rinsed black beans and corn around the chicken.","Cover and cook on LOW 4-5 hours (or HIGH 2 1/2-3 hours) until chicken reaches 165\u00b0F.","Shred chicken with two forks right in the pot. Squeeze in 1 lime and stir. Let soak 5 min.","Warm tortillas in a dry skillet 20-30 sec per side. Shred lettuce.","Fill tortillas with chicken, beans and corn, cheese, lettuce, and sour cream."], baby:"Shredded chicken, squished beans and corn, and small pieces of soft tortilla with cheese.", quick:"Short on time? Cook on HIGH 2 1/2-3 hours (saves ~2 hrs)." },
  { id: 202, name: "Crockpot BBQ Pulled Chicken Sandwiches", time: "5 min", slow: "LOW 5 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf54", tags: ["chicken","bread","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bbq sauce",qty:"1 bottle (18 oz)",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"apple cider vinegar",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"chicken broth",qty:"1/2 cup",aisle:"Canned"},{item:"burger buns",qty:"8",aisle:"Grains"},{item:"coleslaw mix",qty:"1 bag (14 oz)",aisle:"Produce"},{item:"ranch dressing",qty:"1/2 cup",aisle:"Pantry"},{item:"corn",qty:"3 cups",aisle:"Frozen"}], steps:["Use thawed chicken. Put breasts in the slow cooker and season with garlic powder, paprika, and 1 tsp salt.","Whisk 1 1/2 cups BBQ sauce with brown sugar, vinegar, and broth. Pour over the chicken.","Cover and cook on LOW 5 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","Shred chicken in the pot and stir in the rest of the BBQ sauce. Let soak 10 min uncovered.","Toss coleslaw mix with ranch. Microwave corn 4 min.","Pile chicken on buns, top with slaw if you like, and serve with corn."], baby:"Shredded chicken (less sauce), soft bun pieces, and squished corn.", quick:"Short on time? Cook on HIGH 3 hours (saves ~2 hrs)." },
  { id: 203, name: "Crockpot Creamy Italian Chicken Pasta", time: "5 min", slow: "LOW 5 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf5d", tags: ["chicken","pasta","italian","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"cream of chicken soup",qty:"1 can (10.5 oz)",aisle:"Canned"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"cream cheese",qty:"8 oz",aisle:"Dairy"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"},{item:"penne pasta",qty:"1 lb",aisle:"Grains"},{item:"spinach",qty:"5 oz",aisle:"Produce"}], steps:["Use thawed chicken. Put breasts in the slow cooker and season with Italian seasoning and 1 tsp salt.","Whisk cream of chicken soup, broth, and minced garlic. Pour over.","Cover and cook on LOW 5 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","Shred chicken in the pot. Add cream cheese in cubes, cover, and cook 15 min more. Stir until smooth.","Meanwhile boil penne 11 min and drain.","Stir pasta, spinach, and parmesan into the cooker until spinach wilts, about 2 min."], baby:"Soft penne cut in half, shredded chicken, and wilted spinach bits.", quick:"Short on time? Cook on HIGH 3 hours (saves ~2 hrs)." },
  { id: 204, name: "Crockpot White Chicken Chili", time: "10 min", slow: "LOW 5-6 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf72", tags: ["chicken","bread","mexican","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"great northern beans",qty:"3 cans (15 oz each)",aisle:"Canned"},{item:"chicken broth",qty:"4 cups",aisle:"Canned"},{item:"diced green chiles",qty:"2 cans (4 oz each)",aisle:"Canned"},{item:"corn",qty:"1 1/2 cups",aisle:"Frozen"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"oregano",qty:"1 tsp",aisle:"Pantry"},{item:"cream cheese",qty:"8 oz",aisle:"Dairy"},{item:"shredded Mexican blend",qty:"1 1/2 cups",aisle:"Dairy"},{item:"lime",qty:"1",aisle:"Produce"},{item:"crusty bread",qty:"1 loaf",aisle:"Grains"}], steps:["Use thawed chicken. Put breasts in the slow cooker.","Add drained beans, broth, green chiles, corn, minced garlic, cumin, oregano, and 1 1/2 tsp salt.","Cover and cook on LOW 5-6 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","Take out chicken and shred. Mash about 1 cup of beans against the side to thicken.","Return chicken, add cream cheese in cubes, cover 15 min, then stir smooth. Squeeze in the lime.","Serve topped with cheese, with warm crusty bread."], baby:"Squished white beans, shredded chicken, and soft bread for dipping.", quick:"Short on time? Cook on HIGH 3 hours (saves ~2.5 hrs)." },
  { id: 205, name: "Crockpot Maple Dijon Chicken & Sweet Potatoes", time: "10 min", slow: "LOW 6 hrs", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf60", tags: ["chicken","potato","crockpot"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"sweet potatoes",qty:"3",aisle:"Produce"},{item:"maple syrup",qty:"1/3 cup",aisle:"Pantry"},{item:"dijon mustard",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"chicken broth",qty:"1/2 cup",aisle:"Canned"},{item:"cornstarch",qty:"1 tbsp",aisle:"Pantry"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Peel sweet potatoes and cut into 1 1/2-inch chunks. Put them in the bottom of the slow cooker.","Use thawed chicken. Season thighs with 1 1/2 tsp salt and 1/2 tsp pepper and lay on the potatoes.","Whisk maple syrup, dijon, minced garlic, thyme, and broth. Pour over the chicken.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until chicken is 175\u00b0F and potatoes are soft.","Microwave green beans with 2 tbsp water, covered, 5 min. Thicken the sauce with 1 tbsp cornstarch + 1 tbsp water, HIGH 10 min uncovered.","Serve chicken and sweet potatoes with sauce and green beans."], baby:"Soft sweet potato cubes, chicken shreds, and soft green beans \u2014 great finger food.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 206, name: "Crockpot Moroccan Chicken & Chickpeas", time: "10 min", slow: "LOW 6 hrs", protein: "3 lbs chicken thighs", emoji: "\ud83e\udd58", tags: ["chicken","rice","middle-eastern","crockpot"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"chickpeas",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"diced tomatoes",qty:"1 can (28 oz)",aisle:"Canned"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"cinnamon",qty:"1/2 tsp",aisle:"Pantry"},{item:"turmeric",qty:"1 tsp",aisle:"Pantry"},{item:"honey",qty:"2 tbsp",aisle:"Pantry"},{item:"lemon",qty:"1",aisle:"Produce"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"greek yogurt",qty:"1 cup",aisle:"Dairy"}], steps:["Slice carrots into coins. Put them in the slow cooker with drained chickpeas.","Use thawed chicken. Season thighs with cumin, paprika, cinnamon, turmeric, and 1 1/2 tsp salt. Lay on top.","Pour in tomatoes, broth, honey, and minced garlic.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until chicken is 175\u00b0F.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Break chicken into pieces, squeeze in the lemon, and serve over rice with a spoon of yogurt."], baby:"Rice, soft carrot coins, squished chickpeas, and chicken pieces \u2014 mild and soft.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 207, name: "Crockpot Chicken, Bacon & Potato Chowder", time: "20 min", slow: "LOW 6 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf72", tags: ["chicken","potato","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bacon",qty:"10 slices",aisle:"Proteins"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"chicken broth",qty:"5 cups",aisle:"Canned"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"flour",qty:"1/4 cup",aisle:"Pantry"},{item:"heavy cream",qty:"1 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"1 1/2 cups",aisle:"Dairy"}], steps:["Cook bacon in a skillet over medium 8-10 min until crisp. Drain, crumble, and refrigerate for topping.","Peel and cube potatoes into 1/2-inch pieces. Dice carrots small.","Put potatoes, carrots, minced garlic, broth, thyme, and 1 1/2 tsp salt in the slow cooker. Use thawed chicken and set the breasts on top.","Cover and cook on LOW 6 hours (or HIGH 3-4 hours) until chicken reaches 165\u00b0F and potatoes are soft.","Shred chicken. Mash some potatoes against the side. Whisk flour into cream and stir in with cheddar. Cook uncovered on HIGH 15 min to thicken.","Serve topped with crumbled bacon."], baby:"Soft potato, carrot, and chicken from the pot \u2014 drained and cooled, skip the bacon.", quick:"Short on time? Cook on HIGH 3-4 hours (saves ~2.5 hrs)." },
  { id: 208, name: "Crockpot Chicken Pozole Verde", time: "5 min", slow: "LOW 6 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf72", tags: ["chicken","tortilla","mexican","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"salsa verde",qty:"1 jar (16 oz)",aisle:"Canned"},{item:"hominy",qty:"2 cans (25 oz each)",aisle:"Canned"},{item:"chicken broth",qty:"4 cups",aisle:"Canned"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"oregano",qty:"2 tsp",aisle:"Pantry"},{item:"lime",qty:"2",aisle:"Produce"},{item:"cabbage",qty:"1/4 head",aisle:"Produce"},{item:"avocado",qty:"2",aisle:"Produce"},{item:"corn tortillas",qty:"12",aisle:"Grains"}], steps:["Use thawed chicken. Put breasts in the slow cooker.","Add drained hominy, salsa verde, broth, minced garlic, cumin, oregano, and 1 tsp salt.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","Shred chicken with two forks right in the pot. Squeeze in 1 lime.","Thinly slice cabbage and avocado. Warm tortillas in a dry skillet 20 sec per side.","Ladle into bowls and top with cabbage, avocado, and lime wedges. Serve with tortillas."], baby:"Hominy kernels (soft and chewy \u2014 cut in half), shredded chicken, and avocado.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 209, name: "Crockpot Chicken & Stuffing", time: "5 min", slow: "LOW 4 hrs + 1 hr", protein: "3 lbs chicken breast", emoji: "\ud83c\udf57", tags: ["chicken","bread","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"cream of chicken soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"sour cream",qty:"1/2 cup",aisle:"Dairy"},{item:"poultry seasoning",qty:"1 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"stuffing mix",qty:"2 boxes (6 oz each)",aisle:"Grains"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"chicken broth",qty:"1 1/2 cups",aisle:"Canned"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Use thawed chicken. Lay breasts in the slow cooker and season with poultry seasoning, garlic powder, and 1 tsp salt.","Whisk cream of chicken soup and sour cream. Spread over the chicken.","Cover and cook on LOW 4 hours until chicken reaches 165\u00b0F.","Melt butter in the broth (microwave 1 min) and toss with the stuffing mix. Spread over the chicken.","Lay a clean dish towel under the lid to catch steam, cover, and cook 1 more hour on LOW until stuffing is fluffy.","Microwave green beans with 2 tbsp water, covered, 5 min. Serve chicken, sauce, and stuffing with green beans."], baby:"Soft stuffing bits, small chicken pieces with sauce, and soft green beans.", quick:"Short on time? Cook on HIGH 2 1/2 hours, then add stuffing for 45 min (saves ~2 hrs)." },
  { id: 210, name: "Crockpot Ranch Butter Chicken & Rice", time: "5 min", slow: "LOW 5 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf57", tags: ["chicken","rice","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"ranch seasoning packet",qty:"1 packet (1 oz)",aisle:"Pantry"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"pepperoncini",qty:"1 jar (16 oz)",aisle:"Canned",optional:true},{item:"cornstarch",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Use thawed chicken. Put breasts in the slow cooker and sprinkle the ranch seasoning over them.","Pour in broth and minced garlic. Set butter slices on top. Optional: add 5 pepperoncini for a tangy kick (Mississippi-style).","Cover and cook on LOW 5 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Shred chicken in the juices. If you want it thicker, stir in 1 tbsp cornstarch + 1 tbsp water and cook uncovered 10 min.","Serve chicken and buttery juices over rice with broccoli."], baby:"Rice with a little juice, soft broccoli, and chicken shreds \u2014 no pepperoncini.", quick:"Short on time? Cook on HIGH 3 hours (saves ~2 hrs)." },
  { id: 211, name: "Crockpot Chicken Enchilada Stack", time: "5 min", slow: "LOW 4 hrs + 1 hr", protein: "3 lbs chicken breast", emoji: "\ud83c\udf2f", tags: ["chicken","tortilla","mexican","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"enchilada sauce",qty:"2 cans (10 oz each)",aisle:"Canned"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"diced green chiles",qty:"1 can (4 oz)",aisle:"Canned"},{item:"small tortillas",qty:"10",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Use thawed chicken. Put breasts in the slow cooker with 1 can enchilada sauce, cumin, garlic powder, and 1 tsp salt.","Cover and cook on LOW 4 hours (or HIGH 2 hours) until chicken reaches 165\u00b0F.","Take out chicken and shred. Mix with the cooking sauce, drained beans, corn, and green chiles. Wipe out the cooker.","Layer in the cooker: a spoon of sauce from the second can, 3 tortillas (tear to fit), 1/3 of the chicken, 1 cup cheese. Repeat 2 more times, ending with sauce and cheese.","Cover and cook on LOW 1 hour until bubbly and melted.","Let rest 10 min, then cut into wedges. Serve with sour cream."], baby:"Soft cheesy tortilla pieces with chicken and squished beans and corn.", quick:"Short on time? Use HIGH 2 hours for the chicken (saves ~2 hrs)." },
  { id: 212, name: "Crockpot Mexican Street Corn Chicken Chowder", time: "15 min", slow: "LOW 6 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf3d", tags: ["chicken","potato","mexican","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"corn",qty:"4 cups",aisle:"Frozen"},{item:"potatoes",qty:"2 lbs",aisle:"Produce"},{item:"chicken broth",qty:"4 cups",aisle:"Canned"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"chili powder",qty:"2 tsp",aisle:"Pantry"},{item:"cumin",qty:"1 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"cream cheese",qty:"8 oz",aisle:"Dairy"},{item:"milk",qty:"1 cup",aisle:"Dairy"},{item:"shredded Mexican blend",qty:"1 cup",aisle:"Dairy"},{item:"lime",qty:"2",aisle:"Produce"}], steps:["Peel and cube potatoes into 1/2-inch pieces. Dice bell pepper.","Put potatoes, pepper, corn, broth, minced garlic, chili powder, cumin, paprika, and 1 1/2 tsp salt in the slow cooker. Use thawed chicken and set the breasts on top.","Cover and cook on LOW 6 hours (or HIGH 3-4 hours) until chicken reaches 165\u00b0F and potatoes are soft.","Shred chicken in the pot. Mash some potatoes against the side to thicken.","Stir in cream cheese cubes and milk. Cover 15 min, then stir smooth. Squeeze in 1 lime.","Serve topped with cheese and lime wedges."], baby:"Soft potato, corn, and chicken bits from the pot \u2014 cooled.", quick:"Short on time? Cook on HIGH 3-4 hours (saves ~2.5 hrs)." },
  { id: 213, name: "Crockpot Lasagna Soup", time: "15 min", slow: "LOW 6 hrs", protein: "3 lbs ground turkey", emoji: "\ud83c\udf72", tags: ["turkey","pasta","italian","crockpot"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"marinara sauce",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"diced tomatoes",qty:"1 can (28 oz)",aisle:"Canned"},{item:"chicken broth",qty:"6 cups",aisle:"Canned"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"lasagna noodles",qty:"12 oz",aisle:"Grains"},{item:"ricotta",qty:"1 1/2 cups",aisle:"Dairy"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"spinach",qty:"5 oz",aisle:"Produce"}], steps:["Brown turkey in a big skillet over medium-high 8-10 min, breaking it up, until no pink remains (165\u00b0F).","Add turkey, minced garlic, marinara, tomatoes, broth, Italian seasoning, and 1 1/2 tsp salt to the slow cooker. Stir.","Cover and cook on LOW 6 hours (or HIGH 3 hours).","In the last 30 min, switch to HIGH. Break lasagna noodles into 2-inch pieces and stir in. Cover until tender, about 25 min.","Stir in spinach until wilted. Mix ricotta, mozzarella, and parmesan in a bowl.","Ladle soup into bowls and top each with a big spoon of the cheese mix."], baby:"Soft noodle pieces, turkey crumbles, and a spoon of ricotta \u2014 cooled.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 214, name: "Crockpot Stuffed Pepper Soup", time: "20 min", slow: "LOW 6 hrs", protein: "3 lbs ground turkey", emoji: "\ud83e\uded1", tags: ["turkey","rice","crockpot"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"4",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"chicken broth",qty:"5 cups",aisle:"Canned"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"brown sugar",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"1 1/2 cups",aisle:"Grains"},{item:"shredded cheddar",qty:"1 1/2 cups",aisle:"Dairy"}], steps:["Brown turkey in a big skillet over medium-high 8-10 min, breaking it up, until no pink remains (165\u00b0F).","Dice bell peppers into 1/2-inch pieces and mince garlic.","Add turkey, peppers, garlic, tomatoes, tomato sauce, broth, Italian seasoning, paprika, brown sugar, and 1 1/2 tsp salt to the slow cooker.","Cover and cook on LOW 6 hours (or HIGH 3 hours).","In the last 45 min, switch to HIGH and stir in 1 1/2 cups uncooked rice. Cover until tender.","Serve topped with cheddar."], baby:"Soft rice, pepper bits, and turkey crumbles drained from the soup.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 215, name: "Crockpot Turkey Minestrone", time: "20 min", slow: "LOW 6 hrs", protein: "3 lbs ground turkey", emoji: "\ud83c\udf72", tags: ["turkey","pasta","italian","crockpot"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"green beans",qty:"8 oz",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"diced tomatoes",qty:"2 cans (14.5 oz each)",aisle:"Canned"},{item:"chicken broth",qty:"6 cups",aisle:"Canned"},{item:"cannellini beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"small pasta",qty:"8 oz",aisle:"Grains"},{item:"spinach",qty:"5 oz",aisle:"Produce"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"crusty bread",qty:"1 loaf",aisle:"Grains",optional:true}], steps:["Brown turkey in a big skillet over medium-high 8-10 min, breaking it up, until no pink remains (165\u00b0F).","Slice carrots into coins and cut green beans into 1-inch pieces.","Add turkey, carrots, green beans, minced garlic, tomatoes, broth, drained beans, Italian seasoning, and 1 1/2 tsp salt to the slow cooker.","Cover and cook on LOW 6 hours (or HIGH 3 hours).","In the last 25 min, switch to HIGH and stir in pasta. Cover until tender.","Stir in spinach until wilted. Serve topped with parmesan (and bread if you like)."], baby:"Soft pasta, carrot coins, green bean pieces, and turkey crumbles \u2014 drained and cooled.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 216, name: "Crockpot Turkey Sloppy Joes", time: "20 min", slow: "LOW 4 hrs", protein: "3 lbs ground turkey", emoji: "\ud83c\udf54", tags: ["turkey","bread","crockpot"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"ketchup",qty:"1 1/2 cups",aisle:"Pantry"},{item:"tomato paste",qty:"2 tbsp",aisle:"Canned"},{item:"brown sugar",qty:"3 tbsp",aisle:"Pantry"},{item:"yellow mustard",qty:"1 tbsp",aisle:"Pantry"},{item:"apple cider vinegar",qty:"1 tbsp",aisle:"Pantry"},{item:"chili powder",qty:"1 tbsp",aisle:"Pantry"},{item:"burger buns",qty:"8",aisle:"Grains"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy",optional:true},{item:"corn",qty:"3 cups",aisle:"Frozen"}], steps:["Brown turkey in a big skillet over medium-high 8-10 min, breaking it up, until no pink remains (165\u00b0F).","Dice bell peppers small and mince garlic.","Add turkey, peppers, garlic, ketchup, tomato paste, brown sugar, mustard, vinegar, chili powder, and 1 tsp salt to the slow cooker. Stir.","Cover and cook on LOW 4 hours (or HIGH 2 hours). Stir once if you're home.","Microwave corn 4 min. Toast buns if you like.","Spoon onto buns and top with cheddar."], baby:"Turkey mix on small pieces of soft bun, plus squished corn.", quick:"Short on time? Cook on HIGH 2 hours (saves ~2 hrs)." },
  { id: 217, name: "Crockpot Bacon Breakfast Casserole", time: "20 min", slow: "LOW 5 hrs", protein: "12 eggs + bacon", emoji: "\ud83c\udf73", tags: ["eggs","potato","crockpot"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"frozen hash browns",qty:"1 bag (30 oz)",aisle:"Frozen"},{item:"milk",qty:"1 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"butter",qty:"1 tbsp",aisle:"Dairy"}], steps:["Cook bacon in a skillet over medium 8-10 min until crisp. Drain and crumble.","Grease the slow cooker well with butter. Dice the bell pepper.","Layer half the hash browns, half the bacon, half the pepper, and 1 cup cheese. Repeat.","Whisk eggs, milk, garlic powder, 1 tsp salt, and 1/2 tsp pepper. Pour over evenly.","Cover and cook on LOW 5 hours (or HIGH 2 1/2 hours) until the center is set \u2014 a knife comes out clean (160\u00b0F).","Let rest 10 min, then cut into squares."], baby:"Soft egg and potato pieces with cheese \u2014 pick out the bacon.", quick:"Short on time? Cook on HIGH 2 1/2 hours (saves ~2.5 hrs)." },
  { id: 218, name: "Crockpot French Toast Casserole & Bacon", time: "10 min", slow: "LOW 3-4 hrs", protein: "12 eggs + bacon", emoji: "\ud83c\udf5e", tags: ["eggs","bread","crockpot"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"crusty bread",qty:"1 loaf",aisle:"Grains"},{item:"milk",qty:"2 1/2 cups",aisle:"Dairy"},{item:"brown sugar",qty:"1/2 cup",aisle:"Pantry"},{item:"cinnamon",qty:"2 tsp",aisle:"Pantry"},{item:"vanilla",qty:"1 tbsp",aisle:"Pantry"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"syrup",qty:"1 bottle (12 oz)",aisle:"Pantry"},{item:"berries",qty:"1 pint",aisle:"Produce"}], steps:["Grease the slow cooker well with 1 tbsp butter. Cut bread into 1-inch cubes and add to the cooker.","Whisk eggs, milk, brown sugar, cinnamon, vanilla, and a pinch of salt. Pour over the bread and press down so it soaks.","Melt the rest of the butter and drizzle on top.","Cover and cook on LOW 3-4 hours (or HIGH 2 hours) until set in the center (160\u00b0F).","In the last 20 min, bake bacon on a sheet pan at 400\u00b0F for 15-18 min until crisp.","Scoop out and serve with syrup, berries, and bacon."], baby:"Soft French toast cubes (no syrup) and halved berries.", quick:"Short on time? Cook on HIGH 2 hours (saves ~1.5 hrs)." },
  { id: 219, name: "Crockpot Greek Lemon Chicken & Potatoes", time: "10 min", slow: "LOW 6 hrs", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf4b", tags: ["chicken","potato","greek","crockpot"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"oregano",qty:"2 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"chicken broth",qty:"1/2 cup",aisle:"Canned"},{item:"greek yogurt",qty:"1 cup",aisle:"Dairy"},{item:"cucumber",qty:"1",aisle:"Produce"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Halve the baby potatoes and put them in the bottom of the slow cooker.","Use thawed chicken. Season thighs with oregano, 1 1/2 tsp salt, and 1/2 tsp pepper and lay on the potatoes.","Whisk olive oil, broth, juice of 1 lemon, and minced garlic. Pour over.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until chicken is 175\u00b0F and potatoes are tender.","Grate the cucumber, squeeze out the water, and mix with yogurt, a squeeze of lemon, and a pinch of salt. Microwave green beans with 2 tbsp water, covered, 5 min.","Squeeze the other lemon over the chicken. Serve with potatoes, green beans, and the cucumber yogurt sauce."], baby:"Soft potato pieces, chicken shreds, and green beans \u2014 skip the lemon juice on baby's portion.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 220, name: "Crockpot Sesame Chicken & Rice", time: "15 min", slow: "LOW 4 hrs", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf5a", tags: ["chicken","rice","chinese","crockpot"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"honey",qty:"1/2 cup",aisle:"Pantry"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"ketchup",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"sesame oil",qty:"1 tbsp",aisle:"Pantry"},{item:"cornstarch",qty:"3 tbsp",aisle:"Pantry"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Use thawed chicken. Cut thighs into 1 1/2-inch pieces and put them in the slow cooker with 1/2 tsp salt.","Whisk honey, soy sauce, ketchup, minced garlic, and sesame oil. Pour over the chicken and stir.","Cover and cook on LOW 4 hours (or HIGH 2 hours) until chicken is 175\u00b0F.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Stir 3 tbsp cornstarch into 3 tbsp cold water, stir into the cooker, and cook uncovered on HIGH 10-15 min until glossy and thick.","Serve over rice with broccoli, sprinkled with sesame seeds."], baby:"Rice, soft broccoli, and chicken pieces cut small (wipe off extra sauce).", quick:"Short on time? Cook on HIGH 2 hours (saves ~2 hrs)." },
  { id: 221, name: "Crockpot Thai Peanut Chicken & Rice", time: "10 min", slow: "LOW 6 hrs", protein: "3 lbs chicken thighs", emoji: "\ud83e\udd5c", tags: ["chicken","rice","thai","crockpot"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"peanut butter",qty:"1/2 cup",aisle:"Pantry"},{item:"coconut milk",qty:"1 can (13.5 oz)",aisle:"Canned"},{item:"soy sauce",qty:"1/4 cup",aisle:"Pantry"},{item:"honey",qty:"3 tbsp",aisle:"Pantry"},{item:"lime",qty:"2",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Slice bell peppers into strips and carrots into thin coins. Put them in the slow cooker.","Use thawed chicken. Lay the thighs on top.","Whisk peanut butter, coconut milk, soy sauce, honey, juice of 1 lime, minced garlic, and grated ginger until smooth. Pour over.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until chicken is 175\u00b0F.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Shred the chicken into the sauce, squeeze in the other lime, and serve over rice."], baby:"Rice, soft carrots and pepper, and chicken shreds. Contains peanut \u2014 only if baby has already had peanut safely.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 222, name: "Crockpot Hawaiian BBQ Chicken Sliders", time: "5 min", slow: "LOW 5 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf4d", tags: ["chicken","bread","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bbq sauce",qty:"1 bottle (18 oz)",aisle:"Pantry"},{item:"crushed pineapple",qty:"1 can (20 oz)",aisle:"Canned"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"soy sauce",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"hawaiian rolls",qty:"24",aisle:"Grains"},{item:"provolone",qty:"12 slices",aisle:"Dairy"},{item:"baby carrots",qty:"1 lb",aisle:"Produce"}], steps:["Use thawed chicken. Put breasts in the slow cooker and sprinkle with garlic powder and 1 tsp salt.","Stir 1 1/2 cups BBQ sauce with the crushed pineapple (and its juice), brown sugar, and soy sauce. Pour over.","Cover and cook on LOW 5 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","Shred chicken in the pot and stir in the rest of the BBQ sauce. Let it soak 10 min uncovered.","Heat oven to 350\u00b0F. Split rolls, fill with chicken and half a provolone slice, and bake 5 min until the cheese melts. Steam baby carrots in the microwave with 2 tbsp water, covered, 5 min.","Serve sliders with carrots."], baby:"Shredded chicken with a bit of pineapple, soft roll pieces, and soft cooked carrots.", quick:"Short on time? Cook on HIGH 3 hours (saves ~2 hrs)." },
  { id: 223, name: "Crockpot Chicken & Gravy with Mashed Potatoes", time: "5 min", slow: "LOW 5 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf57", tags: ["chicken","potato","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"cream of chicken soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"frozen peas and carrots",qty:"2 cups",aisle:"Frozen"}], steps:["Use thawed chicken. Lay breasts in the slow cooker and season with thyme, garlic powder, 1 tsp salt, and 1/2 tsp pepper.","Whisk cream of chicken soup and broth until smooth. Pour over.","Cover and cook on LOW 5 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","About 30 min before serving, peel and cube potatoes. Boil in salted water 15-18 min until soft, drain, and mash with butter and milk.","Shred or slice the chicken and stir it back into the gravy. Microwave peas and carrots 4 min.","Serve chicken and gravy over mashed potatoes with peas and carrots."], baby:"Mashed potatoes, small chicken pieces, and squished peas and carrots.", quick:"Short on time? Cook on HIGH 3 hours (saves ~2 hrs)." },
  { id: 224, name: "Crockpot Chicken Philly Sandwiches", time: "10 min", slow: "LOW 5 hrs", protein: "3 lbs chicken breast", emoji: "\ud83e\udd6a", tags: ["chicken","bread","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"mushrooms",qty:"8 oz",aisle:"Produce",optional:true},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"provolone",qty:"8 slices",aisle:"Dairy"},{item:"hoagie rolls",qty:"8",aisle:"Grains"},{item:"frozen fries",qty:"1 bag (32 oz)",aisle:"Frozen"}], steps:["Slice bell peppers into strips (and mushrooms if using \u2014 big slices are easy to pick out). Put them in the slow cooker.","Use thawed chicken. Lay breasts on top and season with Italian seasoning, 1 1/2 tsp salt, and 1/2 tsp pepper.","Add broth and minced garlic.","Cover and cook on LOW 5 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","About 30 min before serving, bake fries per the bag (usually 425\u00b0F, 20-25 min).","Chop or shred the chicken and mix with the peppers. Pile into rolls, top with provolone, and broil 1-2 min until melted. Serve with fries."], baby:"Soft chicken pieces, pepper strips, and bits of roll with melted cheese.", quick:"Short on time? Cook on HIGH 3 hours (saves ~2 hrs)." },
  { id: 225, name: "Crockpot Chicken Jambalaya", time: "20 min", slow: "LOW 5 hrs + 45 min", protein: "3 lbs chicken thighs", emoji: "\ud83e\udd58", tags: ["chicken","rice","cajun","crockpot"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"celery",qty:"2 stalks",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"diced tomatoes",qty:"1 can (28 oz)",aisle:"Canned"},{item:"chicken broth",qty:"3 cups",aisle:"Canned"},{item:"cajun seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"white rice",qty:"1 1/2 cups",aisle:"Grains"}], steps:["Use thawed chicken. Cut thighs into 1 1/2-inch pieces and put them in the slow cooker.","Dice bell peppers and celery and mince garlic. Add to the cooker.","Stir in tomatoes, broth, Cajun seasoning (2 tsp is mild \u2014 add more for grown-ups later), paprika, thyme, and 1 tsp salt.","Cover and cook on LOW 5 hours (or HIGH 2 1/2 hours) until chicken is 175\u00b0F.","Switch to HIGH, stir in 1 1/2 cups uncooked rice, cover, and cook 45 min until the rice is tender. Stir once halfway.","Fluff and serve. Hot sauce on the side for grown-ups."], baby:"Soft rice with small chicken pieces and pepper bits \u2014 scoop before adding any hot sauce.", quick:"Short on time? Cook on HIGH 2 1/2 hours before adding rice (saves ~2.5 hrs)." },
  { id: 226, name: "Crockpot Cheesy Chicken Spaghetti", time: "5 min", slow: "LOW 5 hrs", protein: "3 lbs chicken breast", emoji: "\ud83c\udf5d", tags: ["chicken","pasta","crockpot"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"cream of chicken soup",qty:"1 can (10.5 oz)",aisle:"Canned"},{item:"diced tomatoes",qty:"1 can (14.5 oz)",aisle:"Canned"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"italian seasoning",qty:"1 tsp",aisle:"Pantry"},{item:"cream cheese",qty:"8 oz",aisle:"Dairy"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"spaghetti",qty:"1 lb",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Use thawed chicken. Put breasts in the slow cooker with garlic powder, Italian seasoning, and 1 tsp salt.","Pour in cream of chicken soup, diced tomatoes, and broth.","Cover and cook on LOW 5 hours (or HIGH 3 hours) until chicken reaches 165\u00b0F.","Shred chicken in the pot. Add cream cheese in cubes and the cheddar. Cover 15 min, then stir until smooth.","Meanwhile break spaghetti in half and boil 9-10 min. Drain. Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Toss spaghetti into the cheesy chicken. Serve with broccoli."], baby:"Short pieces of cheesy spaghetti, small chicken bits, and soft broccoli.", quick:"Short on time? Cook on HIGH 3 hours (saves ~2 hrs)." },
  { id: 227, name: "Crockpot Chicken Bacon Ranch Potatoes", time: "15 min", slow: "LOW 6 hrs", protein: "3 lbs chicken thighs", emoji: "\ud83e\udd54", tags: ["chicken","potato","crockpot"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"bacon",qty:"8 slices",aisle:"Proteins"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"ranch seasoning packet",qty:"1 packet (1 oz)",aisle:"Pantry"},{item:"chicken broth",qty:"1/2 cup",aisle:"Canned"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"},{item:"shredded cheddar",qty:"1 1/2 cups",aisle:"Dairy"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Cook bacon in a skillet over medium 8-10 min until crisp. Drain, crumble, and set aside in the fridge.","Halve the baby potatoes and put them in the slow cooker.","Use thawed chicken. Lay thighs on the potatoes, sprinkle with the ranch seasoning, add broth, and dot with butter.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until chicken is 175\u00b0F and potatoes are tender.","Break chicken into chunks. Sprinkle cheddar and bacon over everything, cover 5 min until melted. Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Serve with broccoli."], baby:"Soft potato and chicken pieces with a little melted cheese \u2014 skip the bacon.", quick:"Short on time? Use precooked bacon and cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 228, name: "Crockpot Korean Beef & Rice", time: "10 min", slow: "LOW 8 hrs", protein: "3 lbs chuck roast", emoji: "\ud83c\udf5a", tags: ["beef","rice","korean","crockpot"], ingredients: [{item:"chuck roast",qty:"3 lbs",aisle:"Proteins"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/2 cup",aisle:"Pantry"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"sesame oil",qty:"1 tbsp",aisle:"Pantry"},{item:"beef broth",qty:"1/2 cup",aisle:"Canned"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"}], steps:["Cut the roast into 4 chunks and put it in the slow cooker.","Whisk soy sauce, brown sugar, minced garlic, grated ginger, sesame oil, and broth. Pour over the beef.","Cover and cook on LOW 8 hours (or HIGH 4-5 hours) until it shreds easily.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Cut broccoli into florets, slice carrots thin, and microwave together with 2 tbsp water, covered, 5 min.","Shred the beef. Stir 2 tbsp cornstarch into 2 tbsp cold water, stir into the juices, and cook uncovered on HIGH 10 min until glossy.","Serve beef over rice with the veggies and a sprinkle of sesame seeds."], baby:"Rice, soft broccoli and carrots, and tiny shreds of beef.", quick:"Short on time? Cook on HIGH 4-5 hours (saves ~3 hrs)." },
  { id: 229, name: "Crockpot Braised Beef Rigatoni", time: "10 min", slow: "LOW 8 hrs", protein: "3 lbs chuck roast", emoji: "\ud83c\udf5d", tags: ["beef","pasta","italian","crockpot"], ingredients: [{item:"chuck roast",qty:"3 lbs",aisle:"Proteins"},{item:"crushed tomatoes",qty:"1 can (28 oz)",aisle:"Canned"},{item:"tomato paste",qty:"2 tbsp",aisle:"Canned"},{item:"beef broth",qty:"1/2 cup",aisle:"Canned"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"rigatoni",qty:"1 lb",aisle:"Grains"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"},{item:"spinach",qty:"5 oz",aisle:"Produce"}], steps:["Season the roast all over with 1 1/2 tsp salt and 1 tsp pepper and put it in the slow cooker.","Finely grate the carrots (they melt into the sauce) and mince the garlic. Add them with the crushed tomatoes, tomato paste, broth, and Italian seasoning.","Cover and cook on LOW 8 hours (or HIGH 5 hours) until the beef falls apart.","Shred the beef right in the sauce with two forks.","About 15 min before serving, boil rigatoni 12 min and drain.","Toss pasta and spinach into the beef sauce until the spinach wilts. Serve with parmesan."], baby:"Rigatoni cut in half with sauce, tiny beef shreds, and a little parmesan.", quick:"Short on time? Cut the roast into 4 chunks and cook on HIGH 5 hours (saves ~3 hrs)." },
  { id: 230, name: "Crockpot Meatloaf & Baby Potatoes", time: "15 min", slow: "LOW 6 hrs", protein: "3 lbs ground beef", emoji: "\ud83c\udf5e", tags: ["beef","potato","crockpot"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"italian seasoning",qty:"1 tsp",aisle:"Pantry"},{item:"ketchup",qty:"3/4 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Lay two long strips of foil across each other in the slow cooker as a sling, with the ends hanging over the sides.","Put the whole baby potatoes around the edges of the cooker.","Mix beef, breadcrumbs, eggs, milk, garlic powder, Italian seasoning, 1/4 cup ketchup, and 1 1/2 tsp salt with your hands until just combined.","Shape into an oval loaf and set it on the sling in the middle. Mix the rest of the ketchup with brown sugar and spread on top.","Cover and cook on LOW 6 hours (or HIGH 3-4 hours) until the center reaches 160\u00b0F.","Lift out with the foil and rest 10 min before slicing. Microwave green beans with 2 tbsp water, covered, 5 min. Serve with potatoes."], baby:"Soft crumbles of meatloaf, smashed potato, and green beans.", quick:"Short on time? Cook on HIGH 3-4 hours (saves ~2.5 hrs)." },
  { id: 231, name: "Crockpot BBQ Shredded Beef Sandwiches", time: "5 min", slow: "LOW 8-10 hrs", protein: "3 lbs chuck roast", emoji: "\ud83c\udf54", tags: ["beef","bread","crockpot"], ingredients: [{item:"chuck roast",qty:"3 lbs",aisle:"Proteins"},{item:"bbq sauce",qty:"1 bottle (18 oz)",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"apple cider vinegar",qty:"2 tbsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"burger buns",qty:"8",aisle:"Grains"},{item:"coleslaw mix",qty:"1 bag (14 oz)",aisle:"Produce"},{item:"ranch dressing",qty:"1/2 cup",aisle:"Pantry"},{item:"corn",qty:"3 cups",aisle:"Frozen"}], steps:["Rub the roast with paprika, garlic powder, 1 1/2 tsp salt, and 1 tsp pepper. Put it in the slow cooker.","Whisk 1 cup BBQ sauce with brown sugar and vinegar. Pour over.","Cover and cook on LOW 8-10 hours (or HIGH 5-6 hours) until it shreds easily.","Pour off all but 1/2 cup of the juices. Shred the beef and stir in the rest of the BBQ sauce.","Toss coleslaw mix with ranch. Microwave corn 4 min.","Pile beef on buns, top with slaw if you like, and serve with corn."], baby:"Tiny beef shreds (less sauce), soft bun pieces, and squished corn.", quick:"Short on time? Cut the roast into 4 chunks and cook on HIGH 5 hours (saves ~4 hrs)." },
  { id: 232, name: "Crockpot Pepper Steak & Rice", time: "20 min", slow: "LOW 6 hrs", protein: "3 lbs sirloin steak", emoji: "\ud83e\uded1", tags: ["steak","rice","chinese","crockpot"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"4",aisle:"Produce"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"beef broth",qty:"1 cup",aisle:"Canned"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tsp",aisle:"Produce"},{item:"cornstarch",qty:"3 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Slice the steak against the grain into thin strips. Put in the slow cooker.","Slice bell peppers into strips and add on top.","Whisk soy sauce, broth, brown sugar, minced garlic, and grated ginger. Pour over.","Cover and cook on LOW 6 hours (or HIGH 3 hours) until the beef is tender.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Stir 3 tbsp cornstarch into 3 tbsp cold water, stir into the cooker, and cook uncovered on HIGH 10-15 min until thick. Serve over rice."], baby:"Rice, soft pepper strips, and tender steak cut tiny.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 233, name: "Crockpot Beef Lasagna", time: "20 min", slow: "LOW 4-5 hrs", protein: "3 lbs ground beef", emoji: "\ud83e\uddc0", tags: ["beef","pasta","italian","crockpot"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"marinara sauce",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"lasagna noodles",qty:"12 oz",aisle:"Grains"},{item:"ricotta",qty:"2 cups",aisle:"Dairy"},{item:"eggs",qty:"1",aisle:"Dairy"},{item:"shredded mozzarella",qty:"3 cups",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"crusty bread",qty:"1 loaf",aisle:"Grains",optional:true}], steps:["Brown beef in a big skillet over medium-high 8-10 min until no pink remains. Drain. Stir in marinara, minced garlic, and Italian seasoning.","Mix ricotta, egg, 1/4 cup parmesan, and 1/2 tsp salt in a bowl.","Grease the slow cooker. Layer: 1 cup meat sauce, uncooked noodles (break to fit), 1/3 of the ricotta, 1/3 of the meat sauce, 1 cup mozzarella. Repeat 2 more times.","Cover and cook on LOW 4-5 hours (or HIGH 2 1/2 hours) until noodles are tender when poked with a knife.","Sprinkle on the rest of the parmesan, turn off, and let rest 20 min uncovered so it sets.","Scoop and serve, with crusty bread if you like."], baby:"Soft noodle pieces with ricotta and a little meat sauce \u2014 cooled.", quick:"Short on time? Cook on HIGH 2 1/2 hours (saves ~2 hrs)." },
  { id: 234, name: "Crockpot Cheesy Beef & Potato Casserole", time: "25 min", slow: "LOW 6 hrs", protein: "3 lbs ground beef", emoji: "\ud83e\udd54", tags: ["beef","potato","crockpot"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"cream of mushroom soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"corn",qty:"2 cups",aisle:"Frozen"},{item:"butter",qty:"1 tbsp",aisle:"Dairy"}], steps:["Brown beef in a big skillet over medium-high 8-10 min until no pink remains. Drain and season with garlic powder, paprika, and 1 tsp salt.","Peel potatoes and slice them thin, about 1/4 inch.","Whisk cream of mushroom soup with milk.","Grease the slow cooker with butter. Layer half the potatoes, half the beef, half the corn, and half the soup. Repeat.","Cover and cook on LOW 6 hours (or HIGH 3-4 hours) until a knife slides easily through the potatoes.","Sprinkle cheddar on top, cover 10 min until melted, and serve."], baby:"Soft potato slices with cheese, beef crumbles, and squished corn.", quick:"Short on time? Slice potatoes 1/8 inch thin and cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 235, name: "Crockpot Greek Beef Pitas", time: "5 min", slow: "LOW 8 hrs", protein: "3 lbs chuck roast", emoji: "\ud83e\udd59", tags: ["beef","bread","greek","crockpot"], ingredients: [{item:"chuck roast",qty:"3 lbs",aisle:"Proteins"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"oregano",qty:"1 tbsp",aisle:"Pantry"},{item:"beef broth",qty:"1/2 cup",aisle:"Canned"},{item:"pita bread",qty:"8",aisle:"Grains"},{item:"greek yogurt",qty:"1 1/2 cups",aisle:"Dairy"},{item:"cucumber",qty:"2",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"feta",qty:"1/2 cup",aisle:"Dairy",optional:true}], steps:["Rub the roast with oregano, 1 1/2 tsp salt, and 1 tsp pepper. Put it in the slow cooker.","Add broth, juice of 1 lemon, and minced garlic.","Cover and cook on LOW 8 hours (or HIGH 5 hours) until it shreds easily.","Grate 1 cucumber, squeeze out the water, and mix with yogurt, a squeeze of lemon, and a pinch of salt. Dice the other cucumber and halve the tomatoes.","Shred the beef in the juices and squeeze in the rest of the lemon. Warm pitas in a dry skillet 30 sec per side.","Fill pitas with beef, cucumber sauce, tomatoes, cucumber, and feta if you like."], baby:"Tiny beef shreds, soft pita strips with yogurt sauce, and quartered tomatoes.", quick:"Short on time? Cut the roast into 4 chunks and cook on HIGH 5 hours (saves ~3 hrs)." },
  { id: 236, name: "Crockpot Turkey Bolognese & Spaghetti", time: "20 min", slow: "LOW 6 hrs", protein: "3 lbs ground turkey", emoji: "\ud83c\udf5d", tags: ["turkey","pasta","italian","crockpot"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"celery",qty:"2 stalks",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"crushed tomatoes",qty:"1 can (28 oz)",aisle:"Canned"},{item:"tomato paste",qty:"3 tbsp",aisle:"Canned"},{item:"chicken broth",qty:"1/2 cup",aisle:"Canned"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"spaghetti",qty:"1 lb",aisle:"Grains"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"}], steps:["Brown turkey in a big skillet over medium-high 8-10 min, breaking it up, until no pink remains (165\u00b0F).","Finely dice carrots and celery (small bits melt into the sauce) and mince garlic.","Add turkey, carrots, celery, garlic, crushed tomatoes, tomato paste, broth, Italian seasoning, and 1 1/2 tsp salt to the slow cooker. Stir.","Cover and cook on LOW 6 hours (or HIGH 3 hours).","Stir in the milk (makes it rich and mild). About 15 min before serving, boil spaghetti 9-10 min and drain.","Toss spaghetti with sauce and serve topped with parmesan."], baby:"Short spaghetti pieces with sauce and turkey crumbles, plus parmesan.", quick:"Short on time? Cook on HIGH 3 hours (saves ~3 hrs)." },
  { id: 237, name: "Crockpot Italian Stuffed Peppers", time: "20 min", slow: "LOW 6 hrs", protein: "3 lbs ground turkey", emoji: "\ud83e\uded1", tags: ["turkey","rice","crockpot"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"8",aisle:"Produce"},{item:"white rice (microwave)",qty:"2 pouches",aisle:"Grains"},{item:"marinara sauce",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"parmesan",qty:"1/4 cup",aisle:"Dairy"}], steps:["Cut the tops off the peppers and pull out the seeds and ribs.","Mix raw turkey, both rice pouches (no need to heat), 1 cup marinara, 1 cup mozzarella, Italian seasoning, garlic powder, and 1 1/2 tsp salt.","Stuff the peppers and stand them up in the slow cooker. Pour the rest of the marinara over and around them, plus 1/4 cup water in the bottom.","Cover and cook on LOW 6 hours (or HIGH 3-4 hours) until the filling reaches 165\u00b0F.","Top with the rest of the mozzarella and the parmesan. Cover 10 min until melted.","Serve 1-2 peppers each with sauce spooned over."], baby:"Scoop out filling and soft pepper pieces \u2014 cut small and cooled.", quick:"Short on time? Cook on HIGH 3-4 hours (saves ~2.5 hrs)." },
  { id: 238, name: "Crockpot Teriyaki Turkey Meatballs & Rice", time: "20 min", slow: "LOW 4-5 hrs", protein: "3 lbs ground turkey", emoji: "\ud83c\udf61", tags: ["turkey","rice","japanese","crockpot"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"honey",qty:"1/3 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"rice vinegar",qty:"1 tbsp",aisle:"Pantry"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Mix turkey, breadcrumbs, eggs, 2 cloves minced garlic, and 1 tsp salt until just combined.","Roll into about 36 golf-ball meatballs (1 1/2 inch) and set them in the slow cooker.","Whisk soy sauce, honey, brown sugar, rice vinegar, grated ginger, the rest of the garlic (minced), and 1/2 cup water. Pour over.","Cover and cook on LOW 4-5 hours (or HIGH 2-3 hours) until meatballs reach 165\u00b0F inside.","About 30 min before it's done, start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Stir 2 tbsp cornstarch into 2 tbsp cold water, gently stir into the sauce, and cook uncovered on HIGH 10 min until glossy. Serve over rice with broccoli and sesame seeds."], baby:"Rice, soft broccoli, and a meatball cut into small pieces (wipe off extra sauce).", quick:"Short on time? Cook on HIGH 2-3 hours (saves ~2 hrs)." },
  { id: 239, name: "Sheet Pan Honey Garlic Chicken & Broccoli", time: "40 min", protein: "3 lbs chicken thighs", emoji: "\ud83e\udd66", tags: ["chicken","rice","sheetpan"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"broccoli",qty:"3 heads",aisle:"Produce"},{item:"honey",qty:"1/3 cup",aisle:"Pantry"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"cornstarch",qty:"1 tbsp",aisle:"Pantry"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Heat oven to 425\u00b0F. Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Cut chicken into 1 1/2-inch pieces and broccoli into florets. Use 2 large sheet pans so nothing is crowded (crowded pans steam instead of brown).","Whisk honey, soy sauce, minced garlic, and 1 tbsp oil. Toss the chicken in half of it.","Spread chicken on one pan. Toss broccoli with 2 tbsp oil and 1/2 tsp salt and spread on the other.","Roast both 18-20 min, until chicken is 175\u00b0F and broccoli edges are browned.","Microwave the rest of the sauce with 1 tbsp cornstarch + 1 tbsp water for 1 min, stir, and toss with the chicken. Serve over rice with sesame seeds."], baby:"Rice, soft broccoli tops, and small chicken pieces (wipe off extra sauce).", quick:"Short on time? Use chicken tenders cut in thirds \u2014 they roast in 14 min (saves ~6 min)." },
  { id: 240, name: "Sheet Pan Italian Chicken, Potatoes & Green Beans", time: "50 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf57", tags: ["chicken","potato","italian","sheetpan"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"green beans",qty:"1 lb",aisle:"Produce"},{item:"olive oil",qty:"4 tbsp",aisle:"Pantry"},{item:"italian seasoning",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"}], steps:["Heat oven to 425\u00b0F. Halve the baby potatoes. Use 2 large sheet pans so nothing is crowded (crowded pans steam instead of brown).","Toss potatoes with 2 tbsp oil, 1 tsp Italian seasoning, and 1/2 tsp salt. Roast 15 min to get a head start.","Meanwhile cut chicken into 1 1/2-inch pieces and trim the green beans. Toss with 2 tbsp oil, the rest of the Italian seasoning, garlic powder, paprika, and 1 tsp salt.","Push potatoes over and add chicken and green beans to both pans in one layer.","Roast 18-20 min more, until chicken reaches 165\u00b0F and potatoes are golden.","Sprinkle parmesan over everything right out of the oven."], baby:"Soft potato pieces, small chicken bits, and green beans \u2014 no parmesan crust needed.", quick:"Short on time? Cut potatoes into 3/4-inch pieces and skip the head start (saves ~10 min)." },
  { id: 241, name: "Sheet Pan Parmesan Chicken Tenders & Potato Wedges", time: "45 min", protein: "3 lbs chicken tenders", emoji: "\ud83c\udf57", tags: ["chicken","potato","sheetpan"], ingredients: [{item:"chicken tenders",qty:"3 lbs",aisle:"Proteins"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"panko breadcrumbs",qty:"1 1/2 cups",aisle:"Grains"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"4 tbsp",aisle:"Pantry"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"baby carrots",qty:"1 lb",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Cut potatoes into wedges (8 per potato), toss with 2 tbsp oil, 1/2 tsp garlic powder, and 1 tsp salt, and spread on one sheet pan. Roast 15 min.","Meanwhile beat eggs in a bowl. Mix panko, parmesan, the rest of the garlic powder, paprika, and 1/2 tsp salt in another.","Dip each tender in egg, then press into the crumbs. Lay on a second oiled sheet pan and drizzle with 2 tbsp oil.","Flip the wedges and put both pans in. Roast 15-18 min, until tenders reach 165\u00b0F and wedges are crisp.","Microwave baby carrots with 2 tbsp water, covered, 5-6 min until soft.","Serve tenders and wedges with ketchup and carrots."], baby:"Strips of tender (crust and all), soft potato wedge, and soft carrots \u2014 great finger food.", quick:"Short on time? Use frozen fries instead of wedges (saves ~10 min)." },
  { id: 242, name: "Sheet Pan BBQ Chicken & Sweet Potato Wedges", time: "45 min", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf60", tags: ["chicken","potato","sheetpan"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"sweet potatoes",qty:"3 large",aisle:"Produce"},{item:"bbq sauce",qty:"1 cup",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"corn",qty:"3 cups",aisle:"Frozen"}], steps:["Heat oven to 425\u00b0F. Cut sweet potatoes into wedges, toss with 2 tbsp oil and 1/2 tsp salt, and spread on one pan. Roast 15 min.","Meanwhile rub chicken with 1 tbsp oil, paprika, garlic powder, and 1 tsp salt. Lay on a second pan.","Put the chicken in with the potatoes and roast 15 min.","Brush chicken with 3/4 cup BBQ sauce and flip the wedges. Roast 8-10 min more, until chicken is 175\u00b0F.","Microwave corn 4 min.","Serve with the rest of the BBQ sauce for dipping."], baby:"Soft sweet potato wedges (great to hold), chicken shreds, and squished corn.", quick:"Short on time? Use chicken tenders \u2014 they're done 8 min after saucing (saves ~8 min)." },
  { id: 243, name: "Sheet Pan Greek Chicken Pitas", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83e\udd59", tags: ["chicken","bread","greek","sheetpan"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"oregano",qty:"2 tsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"pita bread",qty:"8",aisle:"Grains"},{item:"greek yogurt",qty:"1 1/2 cups",aisle:"Dairy"},{item:"cucumber",qty:"2",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Cut chicken into 1-inch strips and peppers into strips. Use 2 large sheet pans so nothing is crowded (crowded pans steam instead of brown).","Toss with oil, oregano, minced garlic, juice of 1 lemon, and 1 1/2 tsp salt. Spread on the pans.","Roast 18-20 min, until chicken reaches 165\u00b0F.","Meanwhile grate 1 cucumber, squeeze out the water, and mix with yogurt, a squeeze of lemon, and a pinch of salt. Dice the other cucumber and halve the tomatoes.","Warm pitas on the oven rack for the last 2 min.","Fill pitas with chicken, peppers, cucumber sauce, tomatoes, and cucumber."], baby:"Soft pita strips with yogurt sauce, small chicken pieces, and soft pepper strips.", quick:"Short on time? Use store-bought tzatziki (saves ~5 min)." },
  { id: 244, name: "Sheet Pan Chicken Fajitas", time: "35 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf2e", tags: ["chicken","tortilla","mexican","sheetpan"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bell peppers",qty:"4",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"fajita seasoning",qty:"3 tbsp",aisle:"Pantry"},{item:"lime",qty:"2",aisle:"Produce"},{item:"large tortillas",qty:"12",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"avocado",qty:"2",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Slice chicken into thin strips and peppers into strips. Use 2 large sheet pans so nothing is crowded (crowded pans steam instead of brown).","Toss with oil, fajita seasoning, and juice of 1 lime. Spread on the pans.","Roast 15-18 min, until chicken reaches 165\u00b0F. Broil 2 min at the end for charred edges.","Wrap tortillas in foil and warm in the oven for the last 5 min. Slice avocado.","Squeeze the other lime over everything.","Fill tortillas with chicken, peppers, cheese, sour cream, and avocado."], baby:"Soft pepper strips, small chicken pieces, avocado, and tortilla strips with cheese.", quick:"Short on time? Use chicken tenders sliced in half \u2014 no trimming (saves ~5 min)." },
  { id: 245, name: "Sheet Pan Hawaiian Chicken & Pineapple Rice", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf4d", tags: ["chicken","rice","sheetpan"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"pineapple chunks",qty:"1 can (20 oz)",aisle:"Canned"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/4 cup",aisle:"Pantry"},{item:"ketchup",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"cornstarch",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Heat oven to 425\u00b0F. Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Cut chicken into 1 1/2-inch pieces and peppers into chunks. Drain pineapple, saving 1/4 cup juice. Use 2 large sheet pans so nothing is crowded (crowded pans steam instead of brown).","Whisk soy sauce, brown sugar, ketchup, minced garlic, and the pineapple juice.","Toss chicken, peppers, and pineapple with oil and half the sauce. Spread on the pans.","Roast 18-20 min, until chicken reaches 165\u00b0F.","Microwave the rest of the sauce with 1 tbsp cornstarch + 1 tbsp water 1 min, stir, and toss with everything. Serve over rice."], baby:"Rice, soft pineapple pieces (cut small), and chicken bits.", quick:"Short on time? Use microwave rice pouches (saves ~10 min)." },
  { id: 246, name: "Sheet Pan Gnocchi with Chicken & Broccoli", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf5d", tags: ["chicken","pasta","italian","sheetpan"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"gnocchi",qty:"2 lbs",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"olive oil",qty:"4 tbsp",aisle:"Pantry"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"}], steps:["Heat oven to 425\u00b0F. Cut chicken into 1-inch pieces and broccoli into small florets. Use 2 large sheet pans so nothing is crowded (crowded pans steam instead of brown).","Toss shelf-stable gnocchi (straight from the package, no boiling) with 2 tbsp oil and 1/2 tsp salt. Spread on one pan and roast 10 min.","Toss chicken, broccoli, and tomatoes with 2 tbsp oil, Italian seasoning, garlic powder, and 1 tsp salt. Spread on the second pan.","Stir the gnocchi and put both pans in. Roast 15-18 min, until chicken reaches 165\u00b0F and gnocchi are golden.","Combine everything in one pan and toss with parmesan.","Serve right away \u2014 gnocchi are best crispy."], baby:"Soft gnocchi cut in half, small chicken bits, and broccoli tops.", quick:"Short on time? Use 1 lb chicken tenders cut small \u2014 they roast in 12 min (saves ~5 min)." },
  { id: 247, name: "Sheet Pan Beef & Broccoli", time: "35 min", protein: "3 lbs sirloin steak", emoji: "\ud83e\udd66", tags: ["steak","rice","chinese","sheetpan"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"broccoli",qty:"3 heads",aisle:"Produce"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"sesame oil",qty:"1 tbsp",aisle:"Pantry"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Heat oven to 425\u00b0F. Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Slice steak against the grain into thin strips and toss with 1 tbsp cornstarch. Cut broccoli into florets. Use 2 large sheet pans so nothing is crowded (crowded pans steam instead of brown).","Toss broccoli with 2 tbsp oil and 1/2 tsp salt and roast 8 min.","Whisk soy sauce, brown sugar, minced garlic, grated ginger, sesame oil, 1 tbsp cornstarch, and 1/4 cup water. Toss the steak with 1 tbsp oil and half the sauce.","Add steak to the pans in one layer and roast 8-10 min, until just cooked.","Microwave the rest of the sauce 1 min until thick, toss with everything, and serve over rice."], baby:"Rice, soft broccoli tops, and tender steak cut tiny.", quick:"Short on time? Buy pre-sliced stir-fry beef (saves ~8 min)." },
  { id: 248, name: "Sheet Pan Mini Meatloaves & Roasted Potatoes", time: "50 min", protein: "3 lbs ground beef", emoji: "\ud83c\udf5e", tags: ["beef","potato","sheetpan"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"italian seasoning",qty:"1 tsp",aisle:"Pantry"},{item:"ketchup",qty:"3/4 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Halve the potatoes, toss with oil and 1 tsp salt, and spread around the edges of 2 sheet pans. Roast 10 min.","Mix beef, breadcrumbs, eggs, milk, garlic powder, Italian seasoning, 1/4 cup ketchup, and 1 1/2 tsp salt until just combined.","Shape into 8 small loaves (about 4 x 2 1/2 inches). Mix the rest of the ketchup with brown sugar.","Set loaves in the middle of the pans and spread the glaze on top. Add trimmed green beans around them.","Roast 20-25 min, until the loaves reach 160\u00b0F inside.","Rest 5 min and serve with potatoes and green beans."], baby:"Soft crumbles of meatloaf, smashed potato, and green beans.", quick:"Short on time? Make 16 smaller loaves \u2014 they bake in 15-18 min (saves ~7 min)." },
  { id: 249, name: "Sheet Pan Cheeseburger Sliders", time: "35 min", protein: "3 lbs ground beef", emoji: "\ud83c\udf54", tags: ["beef","bread","sheetpan"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"hawaiian rolls",qty:"24",aisle:"Grains"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"sesame seeds",qty:"1 tsp",aisle:"Pantry"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"yellow mustard",qty:"2 tbsp",aisle:"Pantry"},{item:"pickles",qty:"1 jar (16 oz)",aisle:"Canned",optional:true},{item:"baby carrots",qty:"1 lb",aisle:"Produce"}], steps:["Heat oven to 400\u00b0F. Press the beef evenly into a rimmed sheet pan (it shrinks to fit the rolls). Season with garlic powder and 1 1/2 tsp salt.","Bake 15 min, until no pink remains (160\u00b0F). Pour off the fat and cut into 24 squares.","Split rolls without separating them. Put the bottoms on a second sheet pan and spread with ketchup and mustard.","Lay the beef on top, then the cheddar (and pickles if you like). Add the roll tops.","Brush with melted butter, sprinkle sesame seeds, and bake 8-10 min until the cheese melts.","Microwave carrots with 2 tbsp water, covered, 5 min. Cut sliders apart and serve."], baby:"Small pieces of slider without pickles, and soft carrots.", quick:"Short on time? Skip the butter top and bake just 5 min (saves ~4 min)." },
  { id: 250, name: "Sheet Pan Turkey Meatball Parm & Garlic Bread", time: "40 min", protein: "3 lbs ground turkey", emoji: "\ud83e\uddc4", tags: ["turkey","bread","italian","sheetpan"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"marinara sauce",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"french bread",qty:"1 loaf",aisle:"Grains"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Mix turkey, breadcrumbs, eggs, parmesan, Italian seasoning, garlic powder, and 1 1/2 tsp salt.","Roll into about 36 meatballs (1 1/2 inch) and space on 2 oiled sheet pans. Bake 15 min.","Meanwhile split the bread lengthwise. Mix soft butter with minced garlic and spread on the cut sides.","Spoon marinara over the meatballs, top with mozzarella, and add the garlic bread to the pans cut side up. Bake 8-10 min, until meatballs reach 165\u00b0F and cheese melts.","Microwave green beans with 2 tbsp water, covered, 5 min.","Slice the garlic bread and serve with meatballs and green beans."], baby:"A meatball cut small with a little sauce, soft bread pieces, and green beans.", quick:"Short on time? Use a frozen garlic bread loaf (saves ~5 min)." },
  { id: 251, name: "Sheet Pan Sesame Turkey Meatballs & Green Beans", time: "40 min", protein: "3 lbs ground turkey", emoji: "\ud83c\udf5a", tags: ["turkey","rice","asian","sheetpan"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic",qty:"5 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"honey",qty:"1/3 cup",aisle:"Pantry"},{item:"sesame oil",qty:"1 tbsp",aisle:"Pantry"},{item:"cornstarch",qty:"1 tbsp",aisle:"Pantry"},{item:"green beans",qty:"1 1/2 lbs",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Heat oven to 425\u00b0F. Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Mix turkey, breadcrumbs, eggs, 2 cloves minced garlic, and 1 tsp salt. Roll into about 36 meatballs and space on an oiled sheet pan.","Trim green beans, toss with olive oil and 1/2 tsp salt, and spread on a second pan.","Bake both 15-18 min, until meatballs reach 165\u00b0F.","Microwave soy sauce, honey, sesame oil, the rest of the garlic (minced), grated ginger, and 1 tbsp cornstarch + 1 tbsp water for 1-2 min, stirring once, until thick.","Toss meatballs in the glaze and serve over rice with green beans and sesame seeds."], baby:"Rice, soft green beans, and a meatball cut small (wipe off extra glaze).", quick:"Short on time? Roll bigger 2-inch meatballs \u2014 fewer to roll (saves ~5 min)." },
  { id: 252, name: "Sheet Pan Cajun Chicken, Peppers & Rice", time: "40 min", protein: "3 lbs chicken thighs", emoji: "\ud83e\uded1", tags: ["chicken","rice","cajun","sheetpan"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"4",aisle:"Produce"},{item:"corn",qty:"2 cups",aisle:"Frozen"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"cajun seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Heat oven to 425\u00b0F. Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Cut chicken into 1 1/2-inch pieces and peppers into chunks. Use 2 large sheet pans so nothing is crowded (crowded pans steam instead of brown).","Toss chicken, peppers, and frozen corn with oil, Cajun seasoning (2 tsp is mild), paprika, garlic powder, and 1 1/2 tsp salt.","Spread on the pans and roast 18-20 min, until chicken is 175\u00b0F.","Stir butter into the hot rice.","Serve chicken and veggies over buttered rice. Hot sauce on the side for grown-ups."], baby:"Buttered rice, corn, soft pepper, and small chicken pieces \u2014 before any hot sauce.", quick:"Short on time? Use microwave rice pouches (saves ~10 min)." },
  { id: 253, name: "Sheet Pan Pizza Chicken & Garlic Bread", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf55", tags: ["chicken","bread","italian","sheetpan"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"marinara sauce",qty:"1 1/2 cups",aisle:"Canned"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"bell peppers",qty:"1",aisle:"Produce",optional:true},{item:"french bread",qty:"1 loaf",aisle:"Grains"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Slice each breast in half horizontally into thin cutlets so they cook evenly.","Lay on an oiled sheet pan, brush with oil, and season with Italian seasoning, garlic powder, and 1 1/2 tsp salt. Bake 12 min.","Meanwhile split the bread, spread with soft butter mixed with minced garlic, and cut broccoli into florets tossed with a little oil and salt on a second pan.","Top each cutlet with marinara and mozzarella (and diced pepper if you like). Bake with the bread and broccoli 8-10 min, until chicken reaches 165\u00b0F.","Broil 1-2 min if you want browned cheese.","Serve with garlic bread and broccoli."], baby:"Small chicken pieces with melted cheese, soft bread, and broccoli tops.", quick:"Short on time? Buy thin-sliced chicken cutlets (saves ~5 min)." },
  { id: 254, name: "Sheet Pan Breakfast Hash with Eggs & Bacon", time: "50 min", protein: "12 eggs + bacon", emoji: "\ud83c\udf73", tags: ["eggs","potato","sheetpan"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"shredded cheddar",qty:"1 1/2 cups",aisle:"Dairy"}], steps:["Heat oven to 425\u00b0F. Cut potatoes into 3/4-inch cubes and peppers into pieces. Toss with oil, paprika, garlic powder, and 1 1/2 tsp salt. Spread on 2 sheet pans.","Roast 20 min. Lay bacon on a foil-lined third pan (or the edge of a pan) and roast at the same time, 15-18 min until crisp.","Flip the potatoes and roast 5 min more until golden. Crumble the bacon.","Make 6 wells in each pan of potatoes and crack an egg into each. Sprinkle cheese around.","Bake 8-10 min, until whites are set (yolks will be runny; bake 12 min for firm yolks).","Top with bacon and serve."], baby:"Soft potato cubes, finely chopped fully cooked egg (bake baby's egg firm), and cheese.", quick:"Short on time? Use a 30-oz bag of frozen diced hash browns (saves ~10 min)." },
  { id: 255, name: "Sheet Pan Bacon, Egg & Cheese Sandwiches", time: "30 min", protein: "12 eggs + bacon", emoji: "\ud83e\udd6a", tags: ["eggs","bread","sheetpan"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"english muffins",qty:"8",aisle:"Grains"},{item:"cheddar slices",qty:"8",aisle:"Dairy"},{item:"butter",qty:"1 tbsp",aisle:"Dairy"},{item:"berries",qty:"1 pint",aisle:"Produce"}], steps:["Heat oven to 400\u00b0F. Lay bacon on a foil-lined sheet pan and bake 15-18 min until crisp.","Meanwhile grease a second sheet pan with butter. Whisk eggs, milk, 1 tsp salt, and 1/2 tsp pepper and pour in.","Bake the eggs 12-15 min, until set in the center.","Split and toast the English muffins on the oven rack for the last 3 min.","Cut the egg into 8 squares. Stack muffin, egg, cheese, and 1 1/2 slices bacon.","Serve with berries."], baby:"Soft egg squares, small pieces of muffin, and halved berries.", quick:"Short on time? Use precooked bacon warmed for 2 min (saves ~10 min)." },
  { id: 256, name: "Sheet Pan Teriyaki Steak & Veggies", time: "35 min", protein: "3 lbs sirloin steak", emoji: "\ud83e\udd69", tags: ["steak","rice","japanese","sheetpan"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"teriyaki sauce",qty:"1 cup",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Heat oven to 425\u00b0F. Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Cut broccoli into florets, slice carrots thin, and cut peppers into chunks. Toss with 2 tbsp oil and 1/2 tsp salt on 2 sheet pans. Roast 10 min.","Meanwhile cut steak into 1-inch cubes and toss with 1 tbsp oil, minced garlic, 1/2 cup teriyaki sauce, and 1/2 tsp salt.","Push veggies aside and add steak in one layer. Roast 8-10 min for medium (135\u00b0F).","Toss everything with the rest of the teriyaki sauce.","Serve over rice with sesame seeds."], baby:"Rice, soft carrots and broccoli, and steak cut tiny (cook baby's pieces to 145\u00b0F+).", quick:"Short on time? Use a bag of pre-cut stir-fry veggies (saves ~6 min)." },
  { id: 257, name: "Sheet Pan Chicken Quesadillas", time: "50 min", protein: "3 lbs chicken breast", emoji: "\ud83e\uded3", tags: ["chicken","tortilla","mexican","sheetpan"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"taco seasoning",qty:"2 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"1 cup",aisle:"Frozen"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"salsa",qty:"1 cup",aisle:"Canned"}], steps:["Heat oven to 425\u00b0F. Cut chicken into small 1/2-inch pieces, toss with 1 tbsp oil and taco seasoning, and roast on a sheet pan 12-14 min until 165\u00b0F.","Stir in drained black beans and corn.","Brush a second sheet pan with oil. Lay 6 tortillas overlapping so they cover the pan and hang over the edges.","Spread half the cheese, all the chicken mix, then the rest of the cheese. Cover with 4 tortillas and fold the edges in. Brush the top with oil.","Set another sheet pan on top to press it flat. Bake 15 min, remove the top pan, and bake 5 min more until golden.","Cut into squares and serve with sour cream and salsa."], baby:"Small squares of cheesy quesadilla with squished beans and corn.", quick:"Short on time? Use a rotisserie chicken, shredded (saves ~12 min)." },
  { id: 258, name: "Sheet Pan Tandoori Chicken & Rice", time: "45 min", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf5b", tags: ["chicken","rice","indian","sheetpan"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"greek yogurt",qty:"1 cup",aisle:"Dairy"},{item:"lemon",qty:"1",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"garam masala",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"cumin",qty:"1 tsp",aisle:"Pantry"},{item:"turmeric",qty:"1/2 tsp",aisle:"Pantry"},{item:"carrots",qty:"4",aisle:"Produce"},{item:"cauliflower",qty:"1 head",aisle:"Produce",optional:true},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"cucumber",qty:"1",aisle:"Produce"}], steps:["Mix 3/4 cup yogurt, juice of 1/2 lemon, minced garlic, grated ginger, garam masala, paprika, cumin, turmeric, and 1 1/2 tsp salt. Coat the chicken and let sit 15 min (or all day in the fridge).","Heat oven to 425\u00b0F. Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Slice carrots thin (and cut cauliflower into florets if using). Toss with oil and 1/2 tsp salt on one sheet pan.","Lay chicken on a second oiled pan. Roast both 20-22 min, until chicken is 175\u00b0F. Broil 2 min for char.","Dice cucumber and mix with the rest of the yogurt, the other half lemon, and a pinch of salt.","Serve chicken and veggies over rice with the cucumber yogurt."], baby:"Rice, soft carrots, chicken cut small, and a spoon of cucumber yogurt \u2014 mild.", quick:"Short on time? Skip the 15-min rest; it still works (saves ~15 min)." },
  { id: 259, name: "Grilled Cheeseburgers & Corn on the Cob", time: "35 min", protein: "3 lbs ground beef", emoji: "\ud83c\udf54", tags: ["beef","bread","grill"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"cheddar slices",qty:"8",aisle:"Dairy"},{item:"burger buns",qty:"8",aisle:"Grains"},{item:"corn on the cob",qty:"8 ears",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"tomatoes",qty:"2",aisle:"Produce"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"pickles",qty:"1 jar (16 oz)",aisle:"Canned",optional:true}], steps:["Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them. Husk the corn.","Gently shape beef into 8 patties, 3/4 inch thick, with a thumb dent in the middle (keeps them flat). Season both sides with garlic powder and 1 1/2 tsp salt.","Rub corn with 2 tbsp butter and grill 12-15 min, turning every few minutes, until charred in spots.","Add burgers when the corn has 10 min left. Grill 4-5 min per side, until 160\u00b0F inside. Add cheese for the last minute, lid closed.","Toast buns on the grill 30-60 sec. Slice tomatoes and pull lettuce leaves.","Build burgers and serve with the corn and the rest of the butter."], baby:"Small pieces of burger (fully cooked), soft bun, and corn cut off the cob and squished.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times. Boil the corn 5 min instead." },
  { id: 260, name: "Grilled BBQ Chicken, Corn & Cornbread", time: "45 min", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf57", tags: ["chicken","bread","grill"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"bbq sauce",qty:"1 1/2 cups",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"1 tbsp",aisle:"Pantry"},{item:"corn on the cob",qty:"8 ears",aisle:"Produce"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"cornbread mix",qty:"2 boxes (8.5 oz each)",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"milk",qty:"2/3 cup",aisle:"Dairy"}], steps:["Heat oven to 400\u00b0F. Mix cornbread batter with eggs and milk (per box), pour into a greased 9x13 pan, and bake 18-20 min.","Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them. Husk the corn and rub with butter.","Rub chicken with oil, paprika, garlic powder, and 1 1/2 tsp salt.","Grill corn 12-15 min, turning often. Grill chicken 5-6 min per side.","Brush chicken with 1 cup BBQ sauce and grill 1-2 min more per side, until 175\u00b0F (sauce burns if added earlier).","Serve with cornbread, corn, and the rest of the BBQ sauce."], baby:"Chicken shreds (less sauce), cornbread pieces, and corn cut off the cob.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times. Or bake the chicken at 425\u00b0F for 20 min, then sauce and bake 5 more." },
  { id: 261, name: "Grilled Chicken & Pepper Kabobs with Rice", time: "45 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf62", tags: ["chicken","rice","grill"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bell peppers",qty:"4",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"lemon",qty:"1",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"skewers",qty:"12",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Soak wooden skewers in water while you prep.","Cut chicken into 1 1/2-inch cubes and peppers into 1 1/2-inch squares.","Toss with oil, juice of 1 lemon, minced garlic, Italian seasoning, paprika, and 1 1/2 tsp salt.","Thread chicken and peppers onto skewers, leaving a little space between pieces so they cook through. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Grill 10-12 min, turning every 3 min, until chicken reaches 165\u00b0F.","Slide off the skewers and serve over rice."], baby:"Rice, soft pepper pieces, and chicken cut small.", quick:"No grill? Lay skewers on a sheet pan and broil 10-12 min, turning once." },
  { id: 262, name: "Grilled Greek Chicken & Lemon Orzo", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf4b", tags: ["chicken","pasta","greek","grill"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"lemon",qty:"3",aisle:"Produce"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"oregano",qty:"2 tsp",aisle:"Pantry"},{item:"orzo",qty:"1 lb",aisle:"Grains"},{item:"chicken broth",qty:"1 cup",aisle:"Canned"},{item:"spinach",qty:"5 oz",aisle:"Produce"},{item:"feta",qty:"1/2 cup",aisle:"Dairy",optional:true},{item:"cucumber",qty:"1",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"}], steps:["Pound chicken to an even 3/4 inch. Coat with 3 tbsp oil, juice of 1 lemon, minced garlic, oregano, and 1 1/2 tsp salt. Let sit while the grill heats.","Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Grill chicken 6-7 min per side, until 165\u00b0F. Rest 5 min, then slice.","Meanwhile boil orzo 8-9 min and drain. Stir in broth, spinach, juice and zest of 1 lemon, 1 tbsp oil, and 1/2 tsp salt until the spinach wilts.","Dice cucumber and halve tomatoes.","Serve chicken over lemon orzo with cucumber, tomatoes, feta if you like, and lemon wedges."], baby:"Soft orzo, small chicken pieces, and quartered tomatoes.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times." },
  { id: 263, name: "Grilled Chicken Street Tacos", time: "40 min", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf2e", tags: ["chicken","tortilla","mexican","grill"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"lime",qty:"3",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"chili powder",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"corn tortillas",qty:"24",aisle:"Grains"},{item:"avocado",qty:"2",aisle:"Produce"},{item:"cilantro",qty:"small bunch",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"corn on the cob",qty:"4 ears",aisle:"Produce"}], steps:["Toss chicken with oil, juice of 1 lime, cumin, chili powder, garlic powder, and 1 1/2 tsp salt. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Husk corn. Grill corn 12-15 min, turning often.","Grill chicken 5-6 min per side, until 175\u00b0F. Rest 5 min.","Warm tortillas on the grill 20 sec per side and stack in a towel.","Chop chicken small, cut corn off the cob, and dice avocado.","Double up tortillas and fill with chicken, corn, avocado, cilantro, sour cream, and lime."], baby:"Chopped chicken, avocado, corn, and soft tortilla pieces.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times. Use frozen corn, microwaved 4 min." },
  { id: 264, name: "Grilled Huli Huli Chicken & Rice", time: "45 min", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf4d", tags: ["chicken","rice","grill"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"pineapple juice",qty:"1 cup",aisle:"Canned"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"ketchup",qty:"1/3 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/3 cup",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"pineapple chunks",qty:"1 can (20 oz)",aisle:"Canned"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Whisk pineapple juice, soy sauce, ketchup, brown sugar, minced garlic, and grated ginger. Pour 1 cup over the chicken and let sit 15 min (or all day in the fridge). Save the rest.","Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Simmer the saved sauce in a small pot 5 min until syrupy.","Grill chicken 5-6 min per side, brushing with the thick sauce in the last 2 min, until 175\u00b0F. Grill drained pineapple chunks 2 min per side.","Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Slice chicken and serve over rice with grilled pineapple and broccoli."], baby:"Rice, soft pineapple bits, broccoli, and small chicken pieces.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times. Skip the 15-min rest if needed (saves ~15 min)." },
  { id: 265, name: "Grilled Chicken Club Sandwiches", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83e\udd6a", tags: ["chicken","bread","grill"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bacon",qty:"8 slices",aisle:"Proteins"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"brioche buns",qty:"8",aisle:"Grains"},{item:"swiss cheese",qty:"8 slices",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"tomatoes",qty:"2",aisle:"Produce"},{item:"mayo",qty:"1/2 cup",aisle:"Pantry"},{item:"frozen fries",qty:"1 bag (32 oz)",aisle:"Frozen"}], steps:["Heat oven for the fries (usually 425\u00b0F) and bake per the bag, about 20-25 min. Bake bacon on a foil-lined pan alongside, 15-18 min until crisp.","Slice each breast in half horizontally into thin cutlets. Rub with oil, garlic powder, paprika, and 1 1/2 tsp salt.","Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Grill cutlets 3-4 min per side, until 165\u00b0F. Add Swiss for the last minute, lid closed. Toast buns 30 sec.","Slice tomatoes and pull lettuce leaves.","Spread buns with mayo and stack chicken, bacon, lettuce, and tomato. Serve with fries."], baby:"Small chicken pieces with melted cheese, soft bun, and a soft fry or two.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times." },
  { id: 266, name: "Grilled Lemon Pepper Chicken & Potato Wedges", time: "45 min", protein: "3 lbs chicken thighs", emoji: "\ud83e\udd54", tags: ["chicken","potato","grill"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"black pepper",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"green beans",qty:"1 lb",aisle:"Produce"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Cut potatoes into wedges. Microwave in a covered bowl with 2 tbsp water for 8 min, until just tender (so they finish fast on the grill).","Toss chicken with 2 tbsp oil, zest and juice of 1 lemon, pepper, 1 tsp garlic powder, and 1 1/2 tsp salt. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Toss wedges with 2 tbsp oil, the rest of the garlic powder, and 1 tsp salt.","Grill chicken 5-6 min per side, until 175\u00b0F. Grill wedges at the same time 4-5 min per side, until charred.","Microwave green beans with 2 tbsp water, covered, 5 min, then toss with butter.","Squeeze the other lemon over the chicken and serve."], baby:"Soft potato wedge, chicken cut small (skip extra pepper), and green beans.", quick:"No grill? Roast wedges at 425\u00b0F for 25 min and use a grill pan for the chicken." },
  { id: 267, name: "Grilled Ranch Chicken & Potato Salad", time: "45 min", protein: "3 lbs chicken breast", emoji: "\ud83e\udd57", tags: ["chicken","potato","grill"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"ranch seasoning packet",qty:"1 packet (1 oz)",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"baby potatoes",qty:"3 lbs",aisle:"Produce"},{item:"mayo",qty:"3/4 cup",aisle:"Pantry"},{item:"sour cream",qty:"1/4 cup",aisle:"Dairy"},{item:"yellow mustard",qty:"1 tbsp",aisle:"Pantry"},{item:"celery",qty:"2 stalks",aisle:"Produce",optional:true},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"corn on the cob",qty:"6 ears",aisle:"Produce"}], steps:["Halve potatoes and boil in salted water 12-15 min until tender. Add 3 eggs to the pot for the last 10 min. Drain, put eggs in cold water, and spread potatoes out to cool.","Pound chicken to an even 3/4 inch. Rub with oil and the ranch seasoning. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Husk corn and grill 12-15 min, turning often. Grill chicken 6-7 min per side, until 165\u00b0F.","Peel and chop the eggs (and dice celery if using).","Mix mayo, sour cream, mustard, and 1/2 tsp salt. Fold in warm potatoes and eggs.","Slice chicken and serve with potato salad and corn."], baby:"Soft potato pieces, chopped egg, chicken cut small, and corn off the cob.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times. Boil the corn 5 min instead." },
  { id: 268, name: "Grilled BBQ Chicken Pizza", time: "50 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf55", tags: ["chicken","bread","grill"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"pizza dough",qty:"2 balls",aisle:"Dairy"},{item:"bbq sauce",qty:"1 cup",aisle:"Pantry"},{item:"shredded mozzarella",qty:"3 cups",aisle:"Dairy"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"cilantro",qty:"small bunch",aisle:"Produce",optional:true}], steps:["Let the dough sit on the counter while you start. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Pound chicken to 3/4 inch, rub with 1 tbsp oil, garlic powder, and 1 1/2 tsp salt. Grill 6-7 min per side, until 165\u00b0F. Rest 5 min and chop small.","Toss chicken with 1/2 cup BBQ sauce. Dice the bell pepper.","Stretch each dough ball into a thin 12-inch round on an oiled sheet pan. Brush tops with oil.","Flip dough oiled side down onto the grill. Cook 2-3 min until it bubbles and has grill marks. Flip with tongs, then quickly spread BBQ sauce, cheese, chicken, and peppers.","Close the lid and grill 3-5 min, until the cheese melts and the bottom is crisp. Cut and serve."], baby:"Small squares of crust with cheese and tiny chicken bits.", quick:"No grill? Bake on a sheet pan at 475\u00b0F for 12-15 min." },
  { id: 269, name: "Grilled Chicken Shawarma Wraps", time: "40 min", protein: "3 lbs chicken thighs", emoji: "\ud83e\udd59", tags: ["chicken","tortilla","middle-eastern","grill"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"greek yogurt",qty:"1 1/2 cups",aisle:"Dairy"},{item:"lemon",qty:"2",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"turmeric",qty:"1/2 tsp",aisle:"Pantry"},{item:"cinnamon",qty:"1/4 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"large tortillas",qty:"8",aisle:"Grains"},{item:"cucumber",qty:"2",aisle:"Produce"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"lettuce",qty:"1 head",aisle:"Produce"}], steps:["Mix 1/2 cup yogurt, juice of 1 lemon, 2 cloves minced garlic, cumin, paprika, turmeric, cinnamon, oil, and 1 1/2 tsp salt. Coat the chicken and let sit 15 min.","Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Mix the rest of the yogurt with 2 cloves minced garlic, a squeeze of lemon, and a pinch of salt for the sauce. Dice cucumber, halve tomatoes, and shred lettuce.","Grill chicken 5-6 min per side, until 175\u00b0F. Rest 5 min and slice thin.","Warm tortillas on the grill 20 sec per side.","Fill with chicken, garlic yogurt, lettuce, cucumber, and tomatoes. Roll up tight."], baby:"Small chicken pieces with yogurt sauce, cucumber, and soft tortilla strips.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times. Skip the 15-min rest if needed." },
  { id: 270, name: "Grilled Italian Chicken & Veggie Pasta", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf5d", tags: ["chicken","pasta","italian","grill"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"italian dressing",qty:"3/4 cup",aisle:"Pantry"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"zucchini",qty:"2",aisle:"Produce",optional:true},{item:"penne pasta",qty:"1 lb",aisle:"Grains"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Pound chicken to 3/4 inch and coat with 1/2 cup Italian dressing and 1 tsp salt. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Cut peppers (and zucchini if using) into big flat pieces so they don't fall through the grates. Toss with 1 tbsp oil and 1/2 tsp salt.","Boil penne 11 min. Save 1/2 cup pasta water and drain.","Grill chicken 6-7 min per side, until 165\u00b0F. Grill veggies 3-4 min per side alongside.","Slice chicken and chop veggies. Warm 1 tbsp oil with minced garlic in the pasta pot 1 min, then add pasta, chicken, veggies, halved tomatoes, the rest of the dressing, and a splash of pasta water.","Toss with parmesan and serve."], baby:"Penne cut in half, small chicken pieces, and soft pepper bits.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times." },
  { id: 271, name: "Grilled All-Beef Hot Dogs & Pasta Salad", time: "40 min", protein: "3 lbs all-beef hot dogs", emoji: "\ud83c\udf2d", tags: ["beef","bread","grill"], ingredients: [{item:"all-beef hot dogs",qty:"3 lbs",aisle:"Proteins"},{item:"hot dog buns",qty:"24",aisle:"Grains"},{item:"rotini pasta",qty:"1 lb",aisle:"Grains"},{item:"italian dressing",qty:"3/4 cup",aisle:"Pantry"},{item:"cherry tomatoes",qty:"1 pint",aisle:"Produce"},{item:"cucumber",qty:"1",aisle:"Produce"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"shredded mozzarella",qty:"1 cup",aisle:"Dairy"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"yellow mustard",qty:"1/4 cup",aisle:"Pantry"},{item:"corn on the cob",qty:"6 ears",aisle:"Produce"}], steps:["Boil rotini 9-10 min. Drain, rinse with cold water to cool, and drain again.","Halve tomatoes and dice cucumber and pepper. Toss with pasta, Italian dressing, mozzarella, and 1/2 tsp salt. Chill until dinner.","Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them. Husk the corn.","Grill corn 12-15 min, turning often.","Add hot dogs for the last 6-8 min, turning, until browned and hot through (160\u00b0F). Toast buns 30 sec.","Serve hot dogs with ketchup and mustard, pasta salad, and corn."], baby:"Hot dog sliced LENGTHWISE into thin strips, then into small pieces (never coins \u2014 choking risk), plus soft pasta.", quick:"No grill? Pan-fry hot dogs 6-8 min and boil the corn 5 min." },
  { id: 272, name: "Grilled Beef & Veggie Kabobs with Rice", time: "45 min", protein: "3 lbs sirloin steak", emoji: "\ud83c\udf62", tags: ["steak","rice","grill"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"bell peppers",qty:"3",aisle:"Produce"},{item:"baby potatoes",qty:"1 lb",aisle:"Produce",optional:true},{item:"soy sauce",qty:"1/4 cup",aisle:"Pantry"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"skewers",qty:"12",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Soak wooden skewers in water.","Cut steak into 1 1/2-inch cubes. Whisk soy sauce, oil, brown sugar, minced garlic, and paprika and toss with the steak. Let sit 10 min.","Cut peppers into 1 1/2-inch squares. (If using baby potatoes, microwave them covered with 2 tbsp water 6 min first so they finish on the grill.)","Thread steak and veggies onto skewers. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Grill 8-10 min, turning every 2-3 min, until steak reaches 135\u00b0F for medium.","Serve over rice."], baby:"Rice, soft pepper pieces, and steak cut tiny (cook baby's pieces to 145\u00b0F+).", quick:"No grill? Broil skewers on a sheet pan 8-10 min, turning once." },
  { id: 273, name: "Grilled Flank Steak with Chimichurri & Rice", time: "40 min", protein: "3 lbs flank steak", emoji: "\ud83e\udd69", tags: ["steak","rice","grill"], ingredients: [{item:"flank steak",qty:"3 lbs",aisle:"Proteins"},{item:"parsley",qty:"1 bunch",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"red wine vinegar",qty:"3 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"2/3 cup",aisle:"Pantry"},{item:"oregano",qty:"1 tsp",aisle:"Pantry"},{item:"red pepper flakes",qty:"1/4 tsp",aisle:"Pantry",optional:true},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"corn",qty:"3 cups",aisle:"Frozen"}], steps:["Start rice first: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Season steak all over with 2 tsp salt and 1 tsp pepper.","Make chimichurri: finely chop parsley and garlic, then stir with vinegar, oil, oregano, 1/2 tsp salt (and pepper flakes for grown-ups).","Grill steak 5-6 min per side, until 135\u00b0F for medium. Rest 10 min.","Microwave corn 4 min.","Slice steak thin against the grain. Serve over rice with corn and chimichurri spooned over."], baby:"Rice, corn, and steak cut very small (cook baby's pieces to 145\u00b0F+) \u2014 skip the chimichurri.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times." },
  { id: 274, name: "Grilled Ribeye, Baked Potatoes & Corn", time: "40 min", protein: "3 lbs ribeye steak", emoji: "\ud83e\udd69", tags: ["steak","potato","grill"], ingredients: [{item:"ribeye steak",qty:"3 lbs",aisle:"Proteins"},{item:"potatoes",qty:"8",aisle:"Produce"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy"},{item:"corn on the cob",qty:"8 ears",aisle:"Produce"},{item:"olive oil",qty:"1 tbsp",aisle:"Pantry"}], steps:["Scrub potatoes, poke with a fork, and microwave 12-15 min (turn halfway) until soft. Wrap in foil to stay hot.","Season steaks with 2 tsp salt and 1 tsp pepper and let sit while the grill heats. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them. Husk corn.","Mash 4 tbsp soft butter with minced garlic.","Grill corn 12-15 min, turning often. Grill steaks 4-5 min per side for 1-inch thick, until 135\u00b0F for medium.","Top steaks with garlic butter and rest 5 min.","Split potatoes and top with the rest of the butter, sour cream, and cheese. Serve with sliced steak and corn."], baby:"Soft potato with cheese, corn off the cob, and steak cut tiny (cook baby's pieces to 145\u00b0F+).", quick:"No grill? Sear steaks in a hot cast-iron pan 4 min per side." },
  { id: 275, name: "Grilled Steak & Eggs with Hash Browns", time: "35 min", protein: "3 lbs sirloin steak", emoji: "\ud83c\udf73", tags: ["steak","potato","eggs","grill"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"eggs",qty:"8",aisle:"Dairy"},{item:"frozen hash browns",qty:"1 bag (30 oz)",aisle:"Frozen"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy"}], steps:["Heat oven to 425\u00b0F. Spread hash browns on an oiled sheet pan, drizzle with 2 tbsp oil and 1 tsp salt, and bake 25 min until crisp.","Season steak with garlic powder, 2 tsp salt, and 1 tsp pepper. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Grill steak 4-5 min per side, until 135\u00b0F for medium. Rest 5 min.","Meanwhile melt butter in a big skillet over medium and fry eggs 3-4 min, covered, until whites are set.","Sprinkle cheese on the hash browns for the last 2 min.","Slice steak and serve with eggs and hash browns."], baby:"Fully cooked egg chopped small, soft hash browns with cheese, and steak cut tiny (145\u00b0F+).", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times." },
  { id: 276, name: "Grilled Brown Sugar Steak & Mac and Cheese", time: "35 min", protein: "3 lbs sirloin steak", emoji: "\ud83e\uddc0", tags: ["steak","pasta","grill"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"paprika",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"elbow macaroni",qty:"1 lb",aisle:"Grains"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"flour",qty:"3 tbsp",aisle:"Pantry"},{item:"milk",qty:"3 cups",aisle:"Dairy"},{item:"shredded cheddar",qty:"3 cups",aisle:"Dairy"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Mix brown sugar, paprika, garlic powder, 2 tsp salt, and 1 tsp pepper. Rub on the steak. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Boil macaroni 7 min and drain.","In the same pot melt butter, whisk in flour 1 min, then slowly whisk in milk. Simmer 4-5 min until thick. Stir in cheese and 1/2 tsp salt until smooth, then the pasta.","Grill steak 4-5 min per side, until 135\u00b0F for medium (sugar chars fast \u2014 move to cooler side if it darkens). Rest 5 min.","Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Slice steak and serve with mac and cheese and broccoli."], baby:"Mac and cheese, soft broccoli, and steak cut tiny (145\u00b0F+).", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times." },
  { id: 277, name: "Grilled Teriyaki Pineapple Turkey Burgers", time: "35 min", protein: "3 lbs ground turkey", emoji: "\ud83c\udf54", tags: ["turkey","bread","japanese","grill"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1/2 cup",aisle:"Grains"},{item:"teriyaki sauce",qty:"3/4 cup",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"pineapple rings",qty:"1 can (20 oz)",aisle:"Canned"},{item:"provolone",qty:"8 slices",aisle:"Dairy"},{item:"brioche buns",qty:"8",aisle:"Grains"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"frozen fries",qty:"1 bag (32 oz)",aisle:"Frozen"}], steps:["Bake fries per the bag (usually 425\u00b0F, 20-25 min).","Mix turkey, breadcrumbs, 1/4 cup teriyaki sauce, garlic powder, and 1 tsp salt. Shape into 8 patties, 3/4 inch thick (wet hands help). Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Grill patties 5-6 min per side, until 165\u00b0F. Brush with teriyaki sauce in the last 2 min and add provolone, lid closed.","Grill drained pineapple rings 2 min per side. Toast buns 30 sec.","Pull lettuce leaves.","Build burgers with pineapple, lettuce, and extra teriyaki. Serve with fries."], baby:"Small pieces of turkey burger (fully cooked), soft pineapple bits, and bun.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times." },
  { id: 278, name: "Grilled Greek Turkey Burgers & Tzatziki", time: "35 min", protein: "3 lbs ground turkey", emoji: "\ud83c\udf54", tags: ["turkey","bread","greek","grill"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"spinach",qty:"3 oz",aisle:"Produce"},{item:"feta",qty:"1/2 cup",aisle:"Dairy"},{item:"oregano",qty:"2 tsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"greek yogurt",qty:"1 cup",aisle:"Dairy"},{item:"cucumber",qty:"1",aisle:"Produce"},{item:"lemon",qty:"1",aisle:"Produce"},{item:"burger buns",qty:"8",aisle:"Grains"},{item:"tomatoes",qty:"2",aisle:"Produce"},{item:"corn",qty:"3 cups",aisle:"Frozen"}], steps:["Finely chop spinach. Mix with turkey, feta, oregano, 2 cloves minced garlic, and 1 tsp salt. Shape into 8 patties, 3/4 inch thick. Heat grill to medium-high (about 425\u00b0F). Scrape the grates clean and oil them.","Grate cucumber, squeeze out the water, and mix with yogurt, 1 clove minced garlic, a squeeze of lemon, and a pinch of salt.","Grill patties 5-6 min per side, until 165\u00b0F.","Toast buns 30 sec. Slice tomatoes. Microwave corn 4 min.","Build burgers with tzatziki and tomato.","Serve with corn."], baby:"Small pieces of turkey burger with tzatziki, soft bun, and corn.", quick:"No grill? Use a grill pan or big skillet on medium-high \u2014 same times." },
  { id: 279, name: "Freezer Beef & Bean Burritos", time: "40 min", protein: "3 lbs ground beef", emoji: "\ud83c\udf2f", tags: ["beef","tortilla","mexican","freezer"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"taco seasoning",qty:"3 tbsp",aisle:"Pantry"},{item:"refried beans",qty:"2 cans (16 oz each)",aisle:"Canned"},{item:"white rice",qty:"1 cup",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"large tortillas",qty:"16",aisle:"Grains"},{item:"salsa",qty:"1 cup",aisle:"Canned"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Start rice: 1 cup rice + 2 cups water, bring to a boil, cover, simmer on low 18 min.","Brown beef in a big skillet over medium-high 8-10 min until no pink remains. Drain, then stir in taco seasoning and 1/2 cup water. Simmer 3 min.","Stir refried beans and cooked rice into the beef until mixed.","Warm tortillas in the microwave 30 sec so they fold without cracking.","Spread 1/2 cup filling down each tortilla, top with cheese, fold in the sides, and roll tight.","For tonight: toast seam side down in a dry skillet 2 min per side. Serve with salsa and sour cream."], baby:"Small pieces of burrito with beans and cheese (go easy on salsa).", quick:"Short on time? Use microwave rice pouches (saves ~15 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Wrap each cooled burrito in foil and put in a freezer bag. Keeps 3 months. Reheat: unwrap, wrap in a damp paper towel, microwave 2-3 min, flipping halfway, until 165\u00b0F in the middle \u2014 or bake from frozen in foil at 375\u00b0F for 35-40 min." },
  { id: 280, name: "Freezer Chicken Enchiladas", time: "55 min", protein: "3 lbs chicken breast", emoji: "\ud83e\uded3", tags: ["chicken","tortilla","mexican","freezer"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"chicken broth",qty:"4 cups",aisle:"Canned"},{item:"enchilada sauce",qty:"2 cans (19 oz each)",aisle:"Canned"},{item:"cream cheese",qty:"8 oz",aisle:"Dairy"},{item:"diced green chiles",qty:"1 can (4 oz)",aisle:"Canned"},{item:"cumin",qty:"2 tsp",aisle:"Pantry"},{item:"small tortillas",qty:"16",aisle:"Grains"},{item:"shredded Mexican blend",qty:"3 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"}], steps:["Put chicken in a pot, cover with broth, bring to a boil, then simmer covered 15-18 min until 165\u00b0F. Shred with two forks.","Heat oven to 375\u00b0F. Mix chicken with cream cheese, green chiles, cumin, 1 cup cheese, and 1/2 cup enchilada sauce.","Spread 1 cup sauce in a 9x13 pan. Roll 1/3 cup filling in each tortilla and lay seam side down.","Pour the rest of the sauce over and top with the rest of the cheese.","Bake 20 min, until bubbly.","Serve with sour cream."], baby:"Small pieces of enchilada with cheese and a little sauce.", quick:"Short on time? Use a rotisserie chicken, shredded (saves ~20 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Assemble in a foil 9x13 pan but don't bake. Cover tight with foil and freeze up to 3 months. Bake from frozen, covered, at 375\u00b0F for 60 min, then uncovered 10-15 min until 165\u00b0F in the center." },
  { id: 281, name: "Freezer Italian Turkey Meatballs & Spaghetti", time: "45 min", protein: "3 lbs ground turkey", emoji: "\ud83c\udf5d", tags: ["turkey","pasta","italian","freezer"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"marinara sauce",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"spaghetti",qty:"1 lb",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Mix turkey, breadcrumbs, eggs, 1/2 cup parmesan, Italian seasoning, minced garlic, and 1 1/2 tsp salt.","Roll into about 36 meatballs (1 1/2 inch) and space on 2 oiled sheet pans.","Bake 15-18 min, until 165\u00b0F inside.","Meanwhile boil spaghetti 9-10 min and drain. Heat marinara in a big pot. Cut broccoli into florets and microwave with 2 tbsp water, covered, 4-5 min.","Add meatballs to the sauce and simmer 5 min.","Serve over spaghetti with parmesan and broccoli."], baby:"Short spaghetti with sauce and a meatball cut small.", quick:"Short on time? Roll bigger 2-inch meatballs and bake 20 min (saves ~5 min of rolling).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze baked meatballs on a sheet pan 1 hour, then bag them (they won't stick together). Freeze sauce separately in bags. Keeps 3 months. Reheat: simmer frozen meatballs in sauce, covered, 15-20 min until 165\u00b0F. Cook pasta fresh." },
  { id: 282, name: "Freezer Chicken Pot Pie", time: "65 min", protein: "3 lbs chicken breast", emoji: "\ud83e\udd67", tags: ["chicken","bread","freezer"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"chicken broth",qty:"3 cups",aisle:"Canned"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"flour",qty:"1/2 cup",aisle:"Pantry"},{item:"milk",qty:"1 cup",aisle:"Dairy"},{item:"frozen peas and carrots",qty:"3 cups",aisle:"Frozen"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"refrigerated pie crusts",qty:"1 box (2 crusts)",aisle:"Dairy"},{item:"eggs",qty:"1",aisle:"Dairy"}], steps:["Cut chicken into 3/4-inch pieces.","Melt butter in a big pot over medium. Add chicken and cook 5-6 min, stirring, until no pink outside. Stir in flour and cook 1 min.","Slowly stir in broth and milk. Simmer 5 min until thick and chicken is 165\u00b0F. Stir in peas and carrots, thyme, garlic powder, and 1 1/2 tsp salt. Cool 10 min.","Heat oven to 400\u00b0F. Pour the filling into a 9x13 baking dish. Lay both pie crusts over the top, overlapping in the middle, tuck in the edges, and cut 6 slits.","Brush with beaten egg. Bake 30-35 min, until golden and bubbling (cover with foil if the crust browns fast).","Rest 10 min before slicing."], baby:"Soft crust bits, small chicken pieces, and squished peas and carrots.", quick:"Short on time? Use a rotisserie chicken and skip browning (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Assemble the extra pot pie in a foil 9x13 pan but don't bake. Wrap tight in plastic and foil, freeze up to 3 months. Bake from frozen at 400\u00b0F for 60-70 min (foil over the top if it browns fast) until 165\u00b0F in the center." },
  { id: 283, name: "Freezer Beef Lasagna Roll-Ups", time: "50 min", protein: "3 lbs ground beef", emoji: "\ud83e\uddc0", tags: ["beef","pasta","italian","freezer"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"lasagna noodles",qty:"20",aisle:"Grains"},{item:"marinara sauce",qty:"2 jars (24 oz each)",aisle:"Canned"},{item:"ricotta",qty:"2 cups",aisle:"Dairy"},{item:"eggs",qty:"1",aisle:"Dairy"},{item:"shredded mozzarella",qty:"3 cups",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"spinach",qty:"5 oz",aisle:"Produce"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"}], steps:["Boil lasagna noodles 10 min, drain, and lay flat on oiled foil so they don't stick.","Brown beef in a big skillet over medium-high 8-10 min until no pink remains. Drain. Stir in minced garlic, Italian seasoning, 1 jar marinara, and 1 tsp salt.","Heat oven to 375\u00b0F. Chop spinach and mix with ricotta, egg, parmesan, and 1 cup mozzarella.","Spread 1 cup marinara in a 9x13 pan (about 12 roll-ups fit; use a second pan for extras). Spread each noodle with ricotta mix and a layer of meat sauce, roll up, and set seam side down.","Pour the rest of the sauce over and top with the rest of the mozzarella.","Cover with foil and bake 25 min, then uncovered 10 min, until bubbly."], baby:"A roll-up cut into small pieces \u2014 soft and cheesy.", quick:"Short on time? Use oven-ready noodles soaked in hot water 5 min (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze the extra pan unbaked (use a foil pan), covered tight. Keeps 3 months. Bake from frozen, covered, at 375\u00b0F for 60 min, then uncovered 15 min until 165\u00b0F in the center." },
  { id: 284, name: "Homemade Freezer Chicken Nuggets & Sweet Potato Fries", time: "50 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf57", tags: ["chicken","potato","freezer"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"eggs",qty:"3",aisle:"Dairy"},{item:"panko breadcrumbs",qty:"2 cups",aisle:"Grains"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"flour",qty:"1/2 cup",aisle:"Pantry"},{item:"olive oil",qty:"1/4 cup",aisle:"Pantry"},{item:"sweet potatoes",qty:"3 large",aisle:"Produce"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"honey mustard",qty:"1/2 cup",aisle:"Pantry"}], steps:["Heat oven to 425\u00b0F. Cut sweet potatoes into 1/2-inch fries, toss with 2 tbsp oil and 1 tsp salt, and spread on a sheet pan. Bake 25-30 min, flipping halfway.","Cut chicken into 1 1/2-inch nuggets.","Set up 3 bowls: flour with 1 tsp salt; beaten eggs; panko mixed with parmesan, garlic powder, and paprika.","Coat each nugget in flour, egg, then panko. Lay on 2 oiled sheet pans and drizzle with 2 tbsp oil.","Bake 15-18 min, flipping once, until golden and 165\u00b0F.","Serve with fries, ketchup, and honey mustard."], baby:"Nugget strips \u2014 perfect finger food \u2014 and soft sweet potato fries.", quick:"Short on time? Use frozen sweet potato fries (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze baked, cooled nuggets on a sheet pan 1 hour, then bag them. Keeps 3 months. Reheat from frozen at 400\u00b0F for 12-15 min (or air fryer 375\u00b0F, 8-10 min) until 165\u00b0F." },
  { id: 285, name: "Freezer Teriyaki Chicken Stir-Fry Kit & Rice", time: "30 min", protein: "3 lbs chicken breast", emoji: "\ud83e\udd61", tags: ["chicken","rice","japanese","freezer"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"teriyaki sauce",qty:"1 cup",aisle:"Pantry"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"cornstarch",qty:"1 tbsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Cut chicken into 1-inch pieces. Cut broccoli into florets, peppers into strips, and carrots into thin coins.","Toss chicken with 1/2 cup teriyaki sauce, minced garlic, and cornstarch.","Heat oil in a big skillet over medium-high. Cook chicken 6-7 min, stirring, until 165\u00b0F.","Add veggies and 2 tbsp water, cover, and cook 4-5 min until crisp-tender. Stir in the rest of the teriyaki sauce.","Serve over rice with sesame seeds."], baby:"Rice, soft carrots and broccoli, and small chicken pieces.", quick:"Short on time? Use a bag of frozen stir-fry veggies (saves ~8 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Make a kit: put raw chicken tossed with sauce, garlic, and cornstarch in one freezer bag, and the cut veggies in another. Lay flat, freeze up to 3 months. Thaw overnight in the fridge, then cook the same way." },
  { id: 286, name: "Freezer BBQ Beef Meatball Sliders", time: "40 min", protein: "3 lbs ground beef", emoji: "\ud83c\udf54", tags: ["beef","bread","freezer"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"bbq sauce",qty:"1 1/2 cups",aisle:"Pantry"},{item:"honey",qty:"2 tbsp",aisle:"Pantry"},{item:"hawaiian rolls",qty:"24",aisle:"Grains"},{item:"provolone",qty:"12 slices",aisle:"Dairy"},{item:"baby carrots",qty:"1 lb",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Mix beef, breadcrumbs, eggs, garlic powder, and 1 1/2 tsp salt.","Roll into 48 small meatballs (1 1/4 inch) and space on 2 oiled sheet pans.","Bake 12-15 min, until 160\u00b0F inside.","Warm BBQ sauce with honey in a big skillet and toss the meatballs in it.","Split rolls, add 2 meatballs and half a provolone slice to each, and bake 5 min until melted. Microwave carrots with 2 tbsp water, covered, 5 min.","Serve sliders with carrots."], baby:"A meatball cut small (less sauce), soft roll pieces, and soft carrots.", quick:"Short on time? Make 24 bigger meatballs, one per slider (saves ~5 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze baked meatballs (no sauce) on a sheet pan 1 hour, then bag. Keeps 3 months. Reheat: simmer frozen meatballs in BBQ sauce, covered, 15 min until 160\u00b0F, then build sliders." },
  { id: 287, name: "Freezer Baked Turkey Egg Rolls", time: "50 min", protein: "3 lbs ground turkey", emoji: "\ud83e\udd5f", tags: ["turkey","tortilla","chinese","freezer"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"coleslaw mix",qty:"2 bags (14 oz each)",aisle:"Produce"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"soy sauce",qty:"1/3 cup",aisle:"Pantry"},{item:"sesame oil",qty:"1 tbsp",aisle:"Pantry"},{item:"egg roll wrappers",qty:"30",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"sweet and sour sauce",qty:"1 cup",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Brown turkey in a big skillet over medium-high 8-10 min until 165\u00b0F. Add minced garlic, grated ginger, and coleslaw mix and cook 4-5 min until wilted.","Stir in soy sauce and sesame oil. Spread on a sheet pan to cool 10 min (hot filling tears the wrappers).","Heat oven to 425\u00b0F. Put 1/4 cup filling near one corner of a wrapper, fold the corner over, fold in the sides, and roll up. Wet the last corner with water to seal.","Lay on 2 oiled sheet pans seam side down and brush with oil.","Bake 15-18 min, flipping halfway, until golden and crisp. Serve with sweet and sour sauce and rice."], baby:"Filling scooped out of an egg roll (soft cabbage and turkey) with rice.", quick:"Short on time? Skip the rice and serve with fruit (saves a little cleanup).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze baked, cooled egg rolls on a sheet pan 1 hour, then bag. Keeps 3 months. Reheat from frozen at 400\u00b0F for 15-18 min (or air fryer 375\u00b0F, 10 min) until hot in the middle." },
  { id: 288, name: "Freezer Beef & Broccoli Kit & Rice", time: "30 min", protein: "3 lbs flank steak", emoji: "\ud83e\udd66", tags: ["steak","rice","chinese","freezer"], ingredients: [{item:"flank steak",qty:"3 lbs",aisle:"Proteins"},{item:"soy sauce",qty:"1/2 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"cornstarch",qty:"3 tbsp",aisle:"Pantry"},{item:"sesame oil",qty:"1 tbsp",aisle:"Pantry"},{item:"beef broth",qty:"1 cup",aisle:"Canned"},{item:"broccoli",qty:"3 heads",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Slice steak against the grain into thin strips (15 min in the freezer first makes it easier). Toss with 2 tbsp cornstarch.","Whisk soy sauce, brown sugar, minced garlic, grated ginger, sesame oil, broth, and 1 tbsp cornstarch. Cut broccoli into florets.","Heat oil in a big skillet over high. Sear steak in 2 batches, 2-3 min each, and set aside.","Add broccoli and 1/4 cup water, cover, and steam 3 min. Return steak, pour in sauce, and simmer 2 min until glossy.","Serve over rice."], baby:"Rice, soft broccoli tops, and tender steak cut tiny.", quick:"Short on time? Buy pre-sliced stir-fry beef (saves ~8 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Make a kit: put sliced raw steak tossed with cornstarch in one bag and the sauce in a small bag inside it. Freeze up to 3 months. Thaw overnight in the fridge and cook the same way with fresh or frozen broccoli." },
  { id: 289, name: "Freezer Chicken & Broccoli Twice-Baked Potatoes", time: "60 min", protein: "3 lbs chicken breast", emoji: "\ud83e\udd54", tags: ["chicken","potato","freezer"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"potatoes",qty:"8",aisle:"Produce"},{item:"broccoli",qty:"1 head",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"1 tbsp",aisle:"Pantry"}], steps:["Scrub potatoes, poke with a fork, and microwave 15-18 min, turning halfway, until soft. Heat oven to 400\u00b0F.","Meanwhile cut chicken into 1/2-inch pieces and cook in oil in a big skillet over medium-high 7-8 min until 165\u00b0F. Season with garlic powder and 1 tsp salt.","Chop broccoli small and microwave with 2 tbsp water, covered, 3 min.","Halve potatoes lengthwise and scoop the insides into a bowl, leaving a thin shell. Mash with butter, sour cream, milk, 1 cup cheese, and 1 tsp salt.","Stir in chicken and broccoli, pile back into the shells, and top with the rest of the cheese.","Bake 15-20 min, until hot and the cheese is golden."], baby:"Soft scooped potato with cheese, small chicken bits, and broccoli.", quick:"Short on time? Use a rotisserie chicken (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Wrap each filled (unbaked) half in foil and freeze in a bag up to 3 months. Bake from frozen, unwrapped, at 375\u00b0F for 45-50 min until 165\u00b0F in the center." },
  { id: 290, name: "Freezer Philly Cheesesteak Stromboli", time: "50 min", protein: "3 lbs sirloin steak", emoji: "\ud83e\udd6a", tags: ["steak","bread","freezer"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"pizza dough",qty:"2 balls",aisle:"Dairy"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"mushrooms",qty:"8 oz",aisle:"Produce",optional:true},{item:"provolone",qty:"16 slices",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"eggs",qty:"1",aisle:"Dairy"},{item:"marinara sauce",qty:"1 cup",aisle:"Canned",optional:true},{item:"baby carrots",qty:"1 lb",aisle:"Produce"}], steps:["Slice steak paper-thin (15 min in the freezer first helps). Slice peppers (and mushrooms if using).","Heat oil in a big skillet over high. Cook steak in 2 batches 2-3 min each, then peppers 4 min. Season with garlic powder and 1 1/2 tsp salt. Drain well and cool 10 min.","Heat oven to 400\u00b0F. Stretch each dough ball into a 10x14-inch rectangle on parchment.","Layer 4 provolone slices, half the steak mix, and 4 more slices down the middle. Fold the long sides over, pinch the seams and ends, and flip seam side down.","Brush with beaten egg and cut 4 slits. Bake 22-25 min until deep golden.","Rest 10 min, slice, and serve with warm marinara and steamed carrots."], baby:"Soft inside bread with cheese and tiny steak bits, plus soft carrots.", quick:"Short on time? Use shaved steak from the meat counter (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Wrap each extra baked, cooled stromboli in plastic and foil, freeze up to 3 months. Reheat from frozen, in foil, at 375\u00b0F for 35-40 min, then unwrapped 5 min to crisp." },
  { id: 291, name: "Freezer Chicken, Broccoli & Cheddar Mac", time: "45 min", protein: "3 lbs chicken breast", emoji: "\ud83e\uddc0", tags: ["chicken","pasta","freezer"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"elbow macaroni",qty:"1 lb",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"flour",qty:"1/4 cup",aisle:"Pantry"},{item:"milk",qty:"4 cups",aisle:"Dairy"},{item:"shredded cheddar",qty:"4 cups",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"breadcrumbs",qty:"1/2 cup",aisle:"Grains"},{item:"olive oil",qty:"1 tbsp",aisle:"Pantry"}], steps:["Heat oven to 375\u00b0F. Cut chicken into 3/4-inch pieces and cook in oil in a big skillet over medium-high 7-8 min until 165\u00b0F. Season with 1 tsp salt.","Boil macaroni 5 min (a little under \u2014 it finishes in the oven). Add small broccoli florets for the last 2 min. Drain.","In the same pot melt butter, whisk in flour 1 min, then slowly whisk in milk. Simmer 5 min until thick. Stir in 3 cups cheese, garlic powder, and 1 tsp salt.","Stir in pasta, broccoli, and chicken. Spread in a 9x13 pan.","Top with the rest of the cheese and the breadcrumbs.","Bake 20 min until bubbly and golden."], baby:"Soft mac and cheese, small chicken bits, and broccoli tops.", quick:"Short on time? Skip the oven and serve it straight from the pot (saves ~20 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Assemble in a foil pan but don't bake. Cool, cover tight, and freeze up to 3 months. Thaw overnight in the fridge and bake covered at 375\u00b0F for 30 min, then uncovered 15 min until 165\u00b0F." },
  { id: 292, name: "Freezer French Toast Sticks & Bacon", time: "35 min", protein: "12 eggs + bacon", emoji: "\ud83c\udf5e", tags: ["eggs","bread","freezer"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"texas toast",qty:"1 loaf",aisle:"Grains"},{item:"milk",qty:"1 1/2 cups",aisle:"Dairy"},{item:"cinnamon",qty:"2 tsp",aisle:"Pantry"},{item:"vanilla",qty:"2 tsp",aisle:"Pantry"},{item:"brown sugar",qty:"2 tbsp",aisle:"Pantry"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"},{item:"syrup",qty:"1 bottle (12 oz)",aisle:"Pantry"},{item:"berries",qty:"1 pint",aisle:"Produce"}], steps:["Heat oven to 400\u00b0F. Lay bacon on a foil-lined sheet pan and bake 15-18 min until crisp.","Cut each bread slice into 3 sticks.","Whisk eggs, milk, cinnamon, vanilla, brown sugar, and a pinch of salt in a shallow dish.","Dip sticks quickly (2 sec per side) and lay on 2 buttered sheet pans.","Bake 15-18 min, flipping halfway, until golden and set.","Serve with syrup, berries, and bacon."], baby:"French toast sticks are perfect finger food (no syrup), plus halved berries.", quick:"Short on time? Use precooked bacon (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze cooled sticks on a sheet pan 1 hour, then bag. Keeps 2 months. Reheat from frozen in the toaster or at 400\u00b0F for 8-10 min." },
  { id: 293, name: "Freezer Sweet & Sour Turkey Meatballs & Rice", time: "40 min", protein: "3 lbs ground turkey", emoji: "\ud83c\udf5a", tags: ["turkey","rice","freezer"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"pineapple chunks",qty:"1 can (20 oz)",aisle:"Canned"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"brown sugar",qty:"1/3 cup",aisle:"Pantry"},{item:"apple cider vinegar",qty:"1/4 cup",aisle:"Pantry"},{item:"soy sauce",qty:"2 tbsp",aisle:"Pantry"},{item:"cornstarch",qty:"2 tbsp",aisle:"Pantry"},{item:"bell peppers",qty:"2",aisle:"Produce"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Heat oven to 425\u00b0F. Start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Mix turkey, breadcrumbs, eggs, garlic powder, and 1 1/2 tsp salt. Roll into about 36 meatballs and bake on 2 oiled sheet pans 15-18 min until 165\u00b0F.","Drain pineapple, saving the juice. Whisk juice, ketchup, brown sugar, vinegar, soy sauce, and cornstarch.","Cut peppers into chunks and cook in a big skillet with a splash of oil over medium-high 4 min.","Pour in the sauce and simmer 2-3 min until thick. Add meatballs and pineapple and toss.","Serve over rice."], baby:"Rice, soft pineapple bits, and a meatball cut small.", quick:"Short on time? Use microwave rice pouches (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze baked meatballs on a sheet pan 1 hour, then bag. Freeze sauce in a separate bag. Keeps 3 months. Reheat: simmer frozen meatballs in the sauce, covered, 15 min until 165\u00b0F." },
  { id: 294, name: "Freezer Beef & Potato Hand Pies", time: "60 min", protein: "3 lbs ground beef", emoji: "\ud83e\udd5f", tags: ["beef","bread","freezer"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"potatoes",qty:"1 lb",aisle:"Produce"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"frozen peas",qty:"1 cup",aisle:"Frozen"},{item:"beef broth",qty:"1/2 cup",aisle:"Canned"},{item:"flour",qty:"2 tbsp",aisle:"Pantry"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"refrigerated pie crusts",qty:"3 boxes (2 crusts each)",aisle:"Dairy"},{item:"eggs",qty:"1",aisle:"Dairy"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"}], steps:["Dice potatoes and carrots into 1/4-inch cubes (small so they cook fast).","Brown beef in a big skillet over medium-high 8-10 min until no pink remains. Drain. Add potatoes and carrots and cook 5 min.","Stir in flour, then broth, thyme, garlic powder, and 1 1/2 tsp salt. Cover and simmer 8 min until potatoes are tender. Stir in peas and cool 10 min.","Heat oven to 400\u00b0F. Unroll crusts and cut each into 2 half-moons (12 total). Put 1/2 cup filling on one side, fold over, and crimp with a fork.","Lay on 2 parchment-lined sheet pans, brush with beaten egg, and cut a small slit in each.","Bake 20-25 min until golden. Serve with ketchup for dipping."], baby:"Small pieces of soft filling and crust \u2014 cooled.", quick:"Short on time? Use frozen diced hash browns instead of dicing potatoes (saves ~8 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze baked, cooled hand pies on a sheet pan 1 hour, then bag. Keeps 3 months. Reheat from frozen at 375\u00b0F for 25-30 min until hot in the middle." },
  { id: 295, name: "Freezer Bacon, Egg & Hash Brown Muffins", time: "40 min", protein: "12 eggs + bacon", emoji: "\ud83e\uddc1", tags: ["eggs","potato","freezer"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"10 slices",aisle:"Proteins"},{item:"frozen hash browns",qty:"3 cups",aisle:"Frozen"},{item:"shredded cheddar",qty:"1 1/2 cups",aisle:"Dairy"},{item:"milk",qty:"1/3 cup",aisle:"Dairy"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"spinach",qty:"2 oz",aisle:"Produce"},{item:"butter",qty:"1 tbsp",aisle:"Dairy"},{item:"berries",qty:"1 pint",aisle:"Produce"}], steps:["Heat oven to 400\u00b0F. Bake bacon on a foil-lined pan 15-18 min until crisp, then crumble. Lower oven to 375\u00b0F.","Grease two 12-cup muffin tins well with butter.","Press 2 tbsp thawed hash browns into each cup and bake 10 min to set.","Whisk eggs, milk, 1 tsp salt, and 1/2 tsp pepper. Dice the pepper and chop the spinach.","Divide bacon, pepper, spinach, and cheese among the cups and pour egg over (about 3/4 full).","Bake 18-20 min, until the centers are set (160\u00b0F). Cool 5 min and pop out. Serve with berries."], baby:"Egg muffins are great finger food \u2014 cut into small pieces (pick out big bacon bits).", quick:"Short on time? Skip the hash brown base (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Freeze cooled muffins on a sheet pan 1 hour, then bag. Keeps 2 months. Reheat: microwave from frozen 60-90 sec, or bake at 350\u00b0F for 15 min." },
  { id: 296, name: "Freezer Coconut Chicken Curry & Rice", time: "40 min", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf5b", tags: ["chicken","rice","indian","freezer"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"coconut milk",qty:"2 cans (13.5 oz each)",aisle:"Canned"},{item:"curry powder",qty:"2 tbsp",aisle:"Pantry"},{item:"tomato paste",qty:"2 tbsp",aisle:"Canned"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"ginger",qty:"1 tbsp",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"potatoes",qty:"1 lb",aisle:"Produce"},{item:"frozen peas",qty:"1 cup",aisle:"Frozen"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"}], steps:["Start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Cut chicken into 1 1/2-inch pieces. Dice potatoes into 3/4-inch cubes and slice carrots.","Heat oil in a big pot over medium-high. Cook chicken 5 min, stirring, until browned on the outside.","Stir in minced garlic, grated ginger, curry powder, and tomato paste and cook 1 min.","Add coconut milk, potatoes, carrots, and 1 1/2 tsp salt. Simmer covered 15 min, until potatoes are tender and chicken is 175\u00b0F. Stir in peas.","Serve over rice."], baby:"Rice with a little curry sauce, soft potato and carrot, and small chicken pieces \u2014 mild.", quick:"Short on time? Use microwave rice pouches (saves ~10 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Cool the curry and freeze in flat bags (no rice) up to 3 months. Thaw overnight in the fridge and simmer 10 min until 165\u00b0F, or microwave from frozen 8-10 min, stirring. Cook rice fresh." },
  { id: 297, name: "Freezer Chicken Fajita Kit", time: "30 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf2e", tags: ["chicken","tortilla","mexican","freezer"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"bell peppers",qty:"4",aisle:"Produce"},{item:"fajita seasoning",qty:"3 tbsp",aisle:"Pantry"},{item:"lime",qty:"2",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"large tortillas",qty:"12",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"avocado",qty:"2",aisle:"Produce"}], steps:["Slice chicken into thin strips and peppers into strips.","Toss chicken with fajita seasoning, 2 tbsp oil, and juice of 1 lime.","Heat 1 tbsp oil in a big skillet over medium-high. Cook chicken in 2 batches, 5-6 min each, until 165\u00b0F. Set aside.","Cook peppers in the same pan 5-6 min until soft and charred in spots. Return chicken and squeeze in the other lime.","Warm tortillas in a dry skillet 20 sec per side. Slice avocado.","Fill tortillas with chicken, peppers, cheese, sour cream, and avocado."], baby:"Soft pepper strips, small chicken pieces, avocado, and tortilla strips with cheese.", quick:"Short on time? Use pre-sliced chicken stir-fry strips (saves ~6 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Make a kit: raw chicken strips tossed with seasoning, oil, and lime in one bag; sliced peppers in another. Lay flat, freeze up to 3 months. Thaw overnight in the fridge and cook the same way." },
  { id: 298, name: "Freezer Vegetable Beef Soup & Crusty Bread", time: "70 min", protein: "3 lbs beef stew meat", emoji: "\ud83c\udf72", tags: ["beef","potato","freezer"], ingredients: [{item:"beef stew meat",qty:"3 lbs",aisle:"Proteins"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"beef broth",qty:"6 cups",aisle:"Canned"},{item:"diced tomatoes",qty:"1 can (28 oz)",aisle:"Canned"},{item:"tomato paste",qty:"2 tbsp",aisle:"Canned"},{item:"potatoes",qty:"1 1/2 lbs",aisle:"Produce"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"green beans",qty:"8 oz",aisle:"Produce"},{item:"corn",qty:"1 1/2 cups",aisle:"Frozen"},{item:"peas",qty:"1 cup",aisle:"Frozen"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"thyme",qty:"1 tsp",aisle:"Pantry"},{item:"crusty bread",qty:"1 loaf",aisle:"Grains"}], steps:["Cut stew meat into 3/4-inch pieces (smaller pieces get tender faster). Season with 1 1/2 tsp salt and 1 tsp pepper.","Heat oil in a big pot over medium-high. Brown beef in 2 batches, 4 min each.","Add broth, tomatoes, tomato paste, minced garlic, and thyme. Bring to a boil, then simmer covered 30 min.","Meanwhile dice potatoes, slice carrots, and cut green beans into 1-inch pieces.","Add potatoes, carrots, and green beans. Simmer covered 15-20 min until the beef and potatoes are tender. Stir in corn and peas for 3 min.","Serve with warm crusty bread."], baby:"Soft potato, carrots, peas, and tiny beef bits from the soup, plus bread for dipping.", quick:"Short on time? Use a pressure cooker: 20 min on high pressure after browning (saves ~25 min).", freeze:"Double it: set servings to 12 before shopping, then freeze half. Cool and freeze in containers or flat bags (leave 1 inch for expansion) up to 3 months. Thaw overnight in the fridge, then simmer 10 min until 165\u00b0F. Potatoes get a little softer after freezing \u2014 still good." },
  { id: 299, name: "Build-Your-Own Taco Bar", time: "30 min", protein: "3 lbs ground beef", emoji: "\ud83c\udf2e", tags: ["beef","tortilla","mexican","kids"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"taco seasoning",qty:"3 tbsp",aisle:"Pantry"},{item:"small tortillas",qty:"16",aisle:"Grains"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"tomatoes",qty:"2",aisle:"Produce"},{item:"avocado",qty:"2",aisle:"Produce"},{item:"black beans",qty:"1 can (15 oz)",aisle:"Canned"},{item:"corn",qty:"2 cups",aisle:"Frozen"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"salsa",qty:"1 jar (16 oz)",aisle:"Canned",optional:true}], steps:["Brown beef in a big skillet over medium-high 8-10 min, breaking it up, until no pink remains. Drain the fat.","Stir in taco seasoning and 3/4 cup water. Simmer 5 min until thick. (Scoop out baby's portion before adding much seasoning if you want it milder.)","Meanwhile shred lettuce, dice tomatoes and avocado, and warm the drained beans and corn in the microwave 3 min.","Put every topping in its own small bowl \u2014 this is the fun part.","Warm tortillas in a dry skillet 20 sec per side and stack in a towel.","Everyone builds their own tacos at the table."], baby:"Soft tortilla pieces with beef crumbles, mashed beans, corn and avocado \u2014 skip salsa.", quick:"Short on time? Use pre-shredded lettuce and a can of corn (saves ~5 min).", kid:"Give her a small plate and let her choose 3 toppings from the bowls herself. Kids eat more when they build it." },
  { id: 300, name: "Make-Your-Own English Muffin Pizzas", time: "35 min", protein: "3 lbs ground turkey", emoji: "\ud83c\udf55", tags: ["turkey","bread","italian","kids"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"fennel seed",qty:"1/2 tsp",aisle:"Pantry",optional:true},{item:"english muffins",qty:"12",aisle:"Grains"},{item:"pizza sauce",qty:"1 jar (14 oz)",aisle:"Canned"},{item:"shredded mozzarella",qty:"3 cups",aisle:"Dairy"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"baby carrots",qty:"1 lb",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Brown turkey in a big skillet over medium-high 8-10 min until no pink remains (165\u00b0F). Season with Italian seasoning, garlic powder, fennel if using, and 1 tsp salt.","Split the English muffins and lay them cut side up on 2 sheet pans. Toast in the oven 4 min.","Dice the bell pepper small. Put sauce, cheese, turkey, and peppers in bowls.","Everyone tops their own: a spoon of sauce, a sprinkle of cheese, then turkey and peppers.","Bake 8-10 min, until the cheese is bubbly.","Cool 2 min and serve with baby carrots (steamed soft for little ones)."], baby:"Pizza cut into small squares, cooled; steamed soft carrots.", quick:"Short on time? Skip pre-toasting the muffins (saves ~4 min).", kid:"Let her spoon on her own sauce and sprinkle the cheese \u2014 make a smiley face with pepper bits." },
  { id: 301, name: "Wagon Wheel Pasta with Mini Meatballs", time: "40 min", protein: "3 lbs ground beef", emoji: "\ud83c\udf5d", tags: ["beef","pasta","italian","kids"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"parmesan",qty:"3/4 cup",aisle:"Dairy"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"wagon wheel pasta",qty:"1 lb",aisle:"Grains"},{item:"marinara sauce",qty:"1 jar (24 oz)",aisle:"Canned"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Mix beef, breadcrumbs, eggs, 1/2 cup parmesan, Italian seasoning, garlic powder, and 1 1/2 tsp salt.","Roll into marble-size mini meatballs (about 3/4 inch \u2014 around 60) and spread on 2 oiled sheet pans.","Bake 10-12 min, until 160\u00b0F inside.","Meanwhile boil wagon wheels 9-10 min. Add small broccoli florets for the last 3 min. Drain.","Warm marinara in the pasta pot, add meatballs, pasta, and broccoli, and toss.","Top with the rest of the parmesan."], baby:"Wagon wheels and broccoli tops with sauce; mini meatballs cut in half.", quick:"Short on time? Use regular rotini and roll 1-inch meatballs (saves ~5 min).", kid:"Mini meatballs + wheels = 'cars and wheels'. Let her count her meatballs as she eats them." },
  { id: 302, name: "Turkey Meatloaf Cupcakes with Mashed Potato Frosting", time: "45 min", protein: "3 lbs ground turkey", emoji: "\ud83e\uddc1", tags: ["turkey","potato","kids"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"1 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"ketchup",qty:"3/4 cup",aisle:"Pantry"},{item:"carrots",qty:"2",aisle:"Produce"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"italian seasoning",qty:"1 tsp",aisle:"Pantry"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"milk",qty:"3/4 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"1/2 cup",aisle:"Dairy"},{item:"peas",qty:"2 cups",aisle:"Frozen"}], steps:["Heat oven to 400\u00b0F and grease 2 muffin tins (18 cups).","Finely grate the carrots. Mix turkey, carrots, breadcrumbs, eggs, 1/4 cup ketchup, garlic powder, Italian seasoning, and 1 1/2 tsp salt.","Pack into 18 muffin cups and spread a little of the rest of the ketchup on each. Bake 20-22 min, until 165\u00b0F inside.","Meanwhile peel and cube potatoes and boil 15-18 min until soft. Drain and mash with butter, milk, cheddar, and 1 tsp salt.","Pipe or spoon a swirl of mashed potato 'frosting' on each meatloaf cupcake. Microwave peas 3 min.","Serve 2-3 cupcakes each with peas."], baby:"Meatloaf crumbled into small soft pieces with mashed potato and squished peas.", quick:"Short on time? Use refrigerated mashed potatoes (saves ~15 min).", kid:"Let her 'frost' her own cupcake with a spoon and add peas as sprinkles." },
  { id: 303, name: "Corn Dog Muffins & Sweet Potato Fries", time: "40 min", protein: "2 lbs all-beef hot dogs", emoji: "\ud83c\udf2d", tags: ["beef","bread","kids"], ingredients: [{item:"all-beef hot dogs",qty:"2 lbs",aisle:"Proteins"},{item:"cornbread mix",qty:"4 boxes (8.5 oz each)",aisle:"Grains"},{item:"eggs",qty:"4",aisle:"Dairy"},{item:"milk",qty:"1 1/3 cups",aisle:"Dairy"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy"},{item:"sweet potatoes",qty:"3 large",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"yellow mustard",qty:"2 tbsp",aisle:"Pantry"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Cut sweet potatoes into fries, toss with oil and 1/2 tsp salt, and bake on a sheet pan 25 min, flipping halfway.","Grease 2 mini muffin tins (48 cups). Mix cornbread mix, eggs, milk, and cheddar.","Cut each hot dog into 3 pieces (about 1 1/2 inches).","Fill muffin cups 2/3 full with batter and push a hot dog piece into the center of each.","Lower oven to 400\u00b0F once the fries are out and bake muffins 12-14 min, until golden (bake in 2 batches if needed). Microwave green beans with 2 tbsp water, covered, 5 min.","Serve with ketchup and mustard for dipping."], baby:"IMPORTANT: pull the hot dog piece out and cut it lengthwise into thin strips, then small bits (never round coins). Cornbread and soft fries are great.", quick:"Short on time? Use frozen sweet potato fries (saves ~10 min).", kid:"Dipping is the fun \u2014 give her a little cup of ketchup for her mini corn dogs." },
  { id: 304, name: "Teriyaki Chicken Rice Balls & Green Beans", time: "40 min", protein: "3 lbs chicken thighs", emoji: "\ud83c\udf59", tags: ["chicken","rice","japanese","kids"], ingredients: [{item:"chicken thighs boneless",qty:"3 lbs",aisle:"Proteins"},{item:"teriyaki sauce",qty:"3/4 cup",aisle:"Pantry"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"short grain rice",qty:"3 cups",aisle:"Grains"},{item:"sesame seeds",qty:"1 tbsp",aisle:"Pantry"},{item:"green beans",qty:"1 1/2 lbs",aisle:"Produce"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"carrots",qty:"2",aisle:"Produce"}], steps:["Rinse rice until the water runs clear. Simmer with 3 3/4 cups water, covered, 18 min, then rest 10 min. (Short grain rice is sticky so the balls hold together.)","Meanwhile cut chicken into small 1/2-inch pieces. Heat oil in a big skillet over medium-high and cook 7-8 min until 175\u00b0F.","Add minced garlic and 1/2 cup teriyaki sauce and simmer 2 min until sticky.","Finely grate the carrots and fold into the warm rice with 1/2 tsp salt.","With wet hands, squeeze 1/3 cup rice around a spoon of chicken into a ball. Roll in sesame seeds. Steam green beans in the microwave with 2 tbsp water, covered, 5 min.","Serve rice balls with the rest of the teriyaki sauce for dipping and green beans."], baby:"A small rice ball broken in pieces, chicken cut tiny, soft green beans. Skip sesame seeds if not introduced yet.", quick:"Short on time? Serve as a teriyaki chicken rice bowl instead of rolling balls (saves ~10 min).", kid:"Let her help squeeze her own rice ball (wet hands!) \u2014 kids love eating what they shaped." },
  { id: 305, name: "Alphabet Soup with Mini Turkey Meatballs", time: "40 min", protein: "3 lbs ground turkey", emoji: "\ud83c\udf72", tags: ["turkey","pasta","kids"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"breadcrumbs",qty:"3/4 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"chicken broth",qty:"10 cups",aisle:"Canned"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"celery",qty:"2 stalks",aisle:"Produce",optional:true},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"alphabet pasta",qty:"8 oz",aisle:"Grains"},{item:"spinach",qty:"3 oz",aisle:"Produce"},{item:"crusty bread",qty:"1 loaf",aisle:"Grains"}], steps:["Mix turkey, breadcrumbs, eggs, parmesan, Italian seasoning, and 1 tsp salt. Roll into marble-size mini meatballs (about 60).","Dice carrots (and celery if using) small. Bring broth, carrots, celery, and minced garlic to a boil in a big pot.","Drop in the meatballs and simmer 10 min, until 165\u00b0F inside.","Stir in alphabet pasta and simmer 6-8 min until tender.","Chop spinach and stir in until wilted. Taste and add salt if needed.","Serve with warm bread."], baby:"Drain a scoop of letters, carrots, and halved meatballs; cool well.", quick:"Short on time? Use small shells or orzo if you can't find alphabet pasta (same time).", kid:"Find the letters in her name in her bowl \u2014 spell it on the side of the plate." },
  { id: 306, name: "Honey Garlic Chicken Drumsticks & Smashed Potatoes", time: "50 min", protein: "3.5 lbs chicken drumsticks", emoji: "\ud83c\udf57", tags: ["chicken","potato","kids"], ingredients: [{item:"chicken drumsticks",qty:"3.5 lbs",aisle:"Proteins"},{item:"honey",qty:"1/4 cup",aisle:"Pantry"},{item:"soy sauce",qty:"1/4 cup",aisle:"Pantry"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"baby potatoes",qty:"2 lbs",aisle:"Produce"},{item:"parmesan",qty:"1/4 cup",aisle:"Dairy"},{item:"corn",qty:"3 cups",aisle:"Frozen"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Heat oven to 425\u00b0F. Boil baby potatoes in salted water 15 min until fork-tender. Drain.","Meanwhile toss drumsticks with 1 tbsp oil and 1 tsp salt and lay on a foil-lined sheet pan. Bake 20 min.","Whisk honey, soy sauce, and minced garlic.","Smash each potato flat with a glass on a second oiled pan, drizzle with 2 tbsp oil, and sprinkle with parmesan and 1/2 tsp salt. Bake 20 min until crispy.","Brush drumsticks with the honey garlic sauce and bake 15-20 min more, until 175\u00b0F near the bone. Microwave corn 4 min and stir in butter.","Serve drumsticks with smashed potatoes and corn."], baby:"Pull the meat off the bone into small pieces (check for small bones), plus soft potato and squished corn. Honey is fine after age 1.", quick:"Short on time? Use chicken thighs \u2014 25 min total in the oven (saves ~10 min).", kid:"Drumsticks come with a built-in handle \u2014 wrap the end in a napkin so she can eat it like a big kid." },
  { id: 307, name: "Garlic Parmesan Butter Noodles with Chicken & Peas", time: "25 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf5c", tags: ["chicken","pasta","italian","kids"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"egg noodles",qty:"1 lb",aisle:"Grains"},{item:"butter",qty:"6 tbsp",aisle:"Dairy"},{item:"garlic",qty:"4 cloves",aisle:"Produce"},{item:"parmesan",qty:"1 cup",aisle:"Dairy"},{item:"peas",qty:"2 cups",aisle:"Frozen"},{item:"olive oil",qty:"1 tbsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"lemon",qty:"1",aisle:"Produce",optional:true}], steps:["Cut chicken into 1/2-inch pieces and season with garlic powder and 1 tsp salt.","Heat oil in a big skillet over medium-high and cook chicken 7-8 min, until 165\u00b0F.","Meanwhile boil egg noodles 7 min, adding peas for the last 2 min. Save 1/2 cup pasta water and drain.","Melt butter in the pasta pot over low and cook minced garlic 1 min.","Add noodles, peas, chicken, parmesan, and a splash of pasta water and toss until glossy.","Grown-ups: add lemon zest and black pepper on top."], baby:"Soft noodles cut short, squished peas, and small chicken pieces.", quick:"Short on time? Use a rotisserie chicken (saves ~8 min).", kid:"Let her shake on her own parmesan 'snow' from a small cup." },
  { id: 308, name: "Hidden Veggie Turkey Bolognese Bow Ties", time: "35 min", protein: "3 lbs ground turkey", emoji: "\ud83c\udf80", tags: ["turkey","pasta","italian","kids"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"carrots",qty:"3",aisle:"Produce"},{item:"zucchini",qty:"1",aisle:"Produce"},{item:"spinach",qty:"3 oz",aisle:"Produce"},{item:"garlic",qty:"3 cloves",aisle:"Produce"},{item:"crushed tomatoes",qty:"1 can (28 oz)",aisle:"Canned"},{item:"tomato paste",qty:"2 tbsp",aisle:"Canned"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"bow tie pasta",qty:"1 lb",aisle:"Grains"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"}], steps:["Finely grate the carrots and zucchini and chop spinach very small (they melt into the sauce \u2014 no picking them out).","Brown turkey in a big pot over medium-high 8-10 min, breaking it up, until no pink remains (165\u00b0F).","Add carrots, zucchini, and minced garlic and cook 4 min until soft.","Stir in crushed tomatoes, tomato paste, spinach, Italian seasoning, and 1 1/2 tsp salt. Simmer 10 min, then stir in the milk.","Meanwhile boil bow ties 11 min and drain.","Toss pasta with sauce and top with parmesan."], baby:"Bow ties cut in half with sauce and turkey crumbles \u2014 veggies already hidden in.", quick:"Short on time? Use a bag of pre-shredded carrots (saves ~4 min).", kid:"Call them 'butterfly pasta' \u2014 ask her to find the biggest butterfly in her bowl." },
  { id: 309, name: "Chicken Pizza Quesadillas with Marinara Dip", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83e\uded3", tags: ["chicken","tortilla","italian","kids"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"italian seasoning",qty:"2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"2 tbsp",aisle:"Pantry"},{item:"large tortillas",qty:"10",aisle:"Grains"},{item:"shredded mozzarella",qty:"3 cups",aisle:"Dairy"},{item:"marinara sauce",qty:"1 1/2 cups",aisle:"Canned"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"cucumber",qty:"2",aisle:"Produce"}], steps:["Cut chicken into small 1/2-inch pieces and season with Italian seasoning, garlic powder, and 1 tsp salt.","Heat 1 tbsp oil in a big skillet over medium-high and cook chicken 6-7 min, until 165\u00b0F. Move to a bowl and wipe out the pan.","Dice the bell pepper small. Fill half of each tortilla with mozzarella, chicken, and peppers, and fold over.","Brush the pan with oil and cook quesadillas over medium 2-3 min per side, until golden and melted.","Warm marinara in the microwave 1 min. Slice cucumbers into rounds.","Cut into triangles and serve with marinara for dipping."], baby:"Thin strips of quesadilla (cooled) and peeled cucumber sticks.", quick:"Short on time? Use a rotisserie chicken (saves ~7 min).", kid:"Pizza you can dip! Give her a little cup of warm marinara and cucumber 'chips'." },
  { id: 310, name: "Mini Chicken Pot Pie Cups", time: "45 min", protein: "3 lbs chicken breast", emoji: "\ud83e\udd67", tags: ["chicken","bread","kids"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"refrigerated biscuits",qty:"2 cans (16 oz each)",aisle:"Dairy"},{item:"cream of chicken soup",qty:"2 cans (10.5 oz each)",aisle:"Canned"},{item:"frozen peas and carrots",qty:"2 cups",aisle:"Frozen"},{item:"milk",qty:"1/2 cup",aisle:"Dairy"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy"},{item:"thyme",qty:"1/2 tsp",aisle:"Pantry"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"1 tbsp",aisle:"Pantry"},{item:"berries",qty:"1 pint",aisle:"Produce"}], steps:["Heat oven to 375\u00b0F and grease 2 muffin tins (16 cups).","Cut chicken into small 1/2-inch pieces and cook in oil in a big skillet over medium-high 7-8 min, until 165\u00b0F.","Stir in cream of chicken soup, milk, peas and carrots, thyme, garlic powder, and 1/2 tsp salt. Simmer 3 min.","Press each biscuit into a muffin cup, up the sides, to make a little bowl.","Fill each with the chicken mix and sprinkle cheese on top. Bake 13-15 min, until the biscuit edges are golden.","Cool 5 min, pop out, and serve with berries."], baby:"Cut a cooled pie cup into small pieces; halve or quarter berries.", quick:"Short on time? Use a rotisserie chicken (saves ~8 min).", kid:"Every pie is her own \u2014 let her press a biscuit into a cup and add cheese on top." },
  { id: 311, name: "Homemade Cheeseburger Pasta", time: "30 min", protein: "3 lbs ground beef", emoji: "\ud83c\udf54", tags: ["beef","pasta","kids"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"elbow macaroni",qty:"1 lb",aisle:"Grains"},{item:"beef broth",qty:"3 cups",aisle:"Canned"},{item:"milk",qty:"1 1/2 cups",aisle:"Dairy"},{item:"tomato sauce",qty:"1 can (15 oz)",aisle:"Canned"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"shredded cheddar",qty:"3 cups",aisle:"Dairy"},{item:"ketchup",qty:"2 tbsp",aisle:"Pantry"},{item:"yellow mustard",qty:"1 tsp",aisle:"Pantry"},{item:"broccoli",qty:"2 heads",aisle:"Produce"}], steps:["Brown beef in a big deep skillet or pot over medium-high 8-10 min until no pink remains. Drain the fat.","Stir in garlic powder, paprika, and 1 1/2 tsp salt.","Add broth, milk, tomato sauce, ketchup, mustard, and dry macaroni. Bring to a boil.","Cover, lower to a simmer, and cook 10-12 min, stirring every few minutes, until the pasta is tender.","Turn off the heat and stir in cheddar until creamy. Microwave broccoli florets with 2 tbsp water, covered, 4-5 min.","Serve with broccoli 'trees'."], baby:"Creamy macaroni and beef crumbles with soft broccoli tops.", quick:"Short on time? Use 2 lbs beef for a faster brown (saves ~3 min).", kid:"Tastes like a cheeseburger in a bowl \u2014 let her plant broccoli 'trees' in her pasta." },
  { id: 312, name: "Pancake Muffins, Scrambled Eggs & Bacon", time: "30 min", protein: "12 eggs + bacon", emoji: "\ud83e\udd5e", tags: ["eggs","bread","kids"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"12 slices",aisle:"Proteins"},{item:"pancake mix",qty:"3 cups",aisle:"Grains"},{item:"milk",qty:"2 cups",aisle:"Dairy"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"},{item:"blueberries",qty:"1 pint",aisle:"Produce"},{item:"syrup",qty:"1 bottle (12 oz)",aisle:"Pantry"},{item:"shredded cheddar",qty:"1/2 cup",aisle:"Dairy"}], steps:["Heat oven to 400\u00b0F. Lay bacon on a foil-lined sheet pan and bake 15-18 min until crisp.","Grease 2 mini muffin tins (48 cups). Mix pancake mix with 1 1/2 cups milk (and 2 eggs if your mix says so) until just combined.","Fill cups 2/3 full and drop 2-3 blueberries in each. Bake 9-11 min until golden.","Whisk the rest of the eggs with the rest of the milk and 1/2 tsp salt. Melt butter in a big nonstick skillet over medium-low.","Cook eggs, stirring slowly, 4-5 min until just set. Stir in cheddar.","Serve pancake muffins with syrup for dipping, eggs, and bacon."], baby:"Pancake muffins pulled in half (blueberries squished), soft cheesy eggs \u2014 skip bacon or chop very fine.", quick:"Short on time? Use precooked bacon (saves ~10 min).", kid:"Breakfast for dinner! Give her a tiny cup of syrup to dip her pancake bites." },
  { id: 313, name: "Baked Popcorn Chicken with Rice & Broccoli Trees", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf7f", tags: ["chicken","rice","kids"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"panko breadcrumbs",qty:"2 cups",aisle:"Grains"},{item:"parmesan",qty:"1/2 cup",aisle:"Dairy"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic powder",qty:"2 tsp",aisle:"Pantry"},{item:"paprika",qty:"1 tsp",aisle:"Pantry"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"white rice",qty:"2 cups",aisle:"Grains"},{item:"broccoli",qty:"2 heads",aisle:"Produce"},{item:"honey mustard",qty:"1/2 cup",aisle:"Pantry"},{item:"butter",qty:"2 tbsp",aisle:"Dairy"}], steps:["Heat oven to 425\u00b0F. Start rice: 2 cups rice + 4 cups water, bring to a boil, cover, simmer on low 18 min.","Cut chicken into 3/4-inch bites (popcorn size).","Beat eggs in one bowl. Mix panko, parmesan, garlic powder, paprika, and 1 tsp salt in another.","Dip bites in egg, then crumbs, and spread on 2 oiled sheet pans. Drizzle with oil.","Bake 12-15 min, flipping once, until golden and 165\u00b0F. Steam broccoli florets in the microwave with 2 tbsp water, covered, 4-5 min.","Stir butter into the rice and serve with chicken, broccoli 'trees', and honey mustard."], baby:"Popcorn chicken cut in half (soft inside), buttered rice, broccoli tops.", quick:"Short on time? Use microwave rice pouches (saves ~10 min).", kid:"Serve in a paper cup like real popcorn chicken, with a dip cup on the side." },
  { id: 314, name: "Mini Steak Sliders & Sweet Potato Fries", time: "40 min", protein: "3 lbs sirloin steak", emoji: "\ud83c\udf54", tags: ["steak","bread","kids"], ingredients: [{item:"sirloin steak",qty:"3 lbs",aisle:"Proteins"},{item:"hawaiian rolls",qty:"24",aisle:"Grains"},{item:"provolone",qty:"12 slices",aisle:"Dairy"},{item:"butter",qty:"3 tbsp",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"sweet potatoes",qty:"3 large",aisle:"Produce"},{item:"olive oil",qty:"3 tbsp",aisle:"Pantry"},{item:"ketchup",qty:"1/2 cup",aisle:"Pantry"},{item:"baby carrots",qty:"1 lb",aisle:"Produce"}], steps:["Heat oven to 425\u00b0F. Cut sweet potatoes into fries, toss with 2 tbsp oil and 1/2 tsp salt, and bake 25 min, flipping halfway.","Season steak with garlic powder, 1 1/2 tsp salt, and 1/2 tsp pepper. Sear in 1 tbsp oil in a hot skillet 4-5 min per side, until 135\u00b0F for medium. Rest 5 min.","Slice steak very thin against the grain (thin slices are easy for little teeth).","Split the rolls as one slab, fill with steak and provolone, and brush the tops with melted butter.","Bake 5-7 min until the cheese melts. Steam baby carrots in the microwave with 2 tbsp water, covered, 5 min.","Cut sliders apart and serve with fries and ketchup."], baby:"Steak cooked to 145\u00b0F+ for baby, chopped very fine; soft roll, sweet potato fries, soft carrots.", quick:"Short on time? Use frozen sweet potato fries (saves ~10 min).", kid:"'Baby burgers' sized just for her \u2014 let her pick the one she wants from the tray." },
  { id: 315, name: "Bacon & Egg Breakfast Pizza", time: "35 min", protein: "12 eggs + bacon", emoji: "\ud83c\udf55", tags: ["eggs","bread","kids"], ingredients: [{item:"eggs",qty:"12",aisle:"Dairy"},{item:"bacon",qty:"10 slices",aisle:"Proteins"},{item:"pizza dough",qty:"2 balls",aisle:"Dairy"},{item:"shredded mozzarella",qty:"2 cups",aisle:"Dairy"},{item:"shredded cheddar",qty:"1 cup",aisle:"Dairy"},{item:"frozen hash browns",qty:"2 cups",aisle:"Frozen"},{item:"milk",qty:"1/4 cup",aisle:"Dairy"},{item:"butter",qty:"1 tbsp",aisle:"Dairy"},{item:"berries",qty:"1 pint",aisle:"Produce"}], steps:["Heat oven to 450\u00b0F. Bake bacon on a foil-lined pan 12-15 min until crisp, then crumble. Thaw hash browns in the microwave 2 min.","Stretch each dough ball into a 12-inch round on an oiled sheet pan. Bake 6 min until puffed.","Whisk eggs, milk, and 1/2 tsp salt. Melt butter in a big nonstick skillet over medium-low and soft-scramble 3-4 min until just set.","Top each crust with mozzarella, eggs, hash browns, bacon, and cheddar.","Bake 8-10 min, until the crust is golden and the cheese melts.","Cut into slices and serve with berries."], baby:"Small squares of crust with egg and cheese (skip big bacon bits); quartered berries.", quick:"Short on time? Use pre-baked pizza crusts (saves ~6 min).", kid:"Pizza for dinner with breakfast on top \u2014 let her sprinkle the bacon 'confetti'." },
  { id: 316, name: "Cheesy Chicken Pinwheels & Fruit", time: "40 min", protein: "3 lbs chicken breast", emoji: "\ud83c\udf65", tags: ["chicken","tortilla","kids"], ingredients: [{item:"chicken breasts",qty:"6 breasts (3 lbs)",aisle:"Proteins"},{item:"cream cheese",qty:"8 oz",aisle:"Dairy"},{item:"shredded cheddar",qty:"2 cups",aisle:"Dairy"},{item:"ranch seasoning packet",qty:"1 packet (1 oz)",aisle:"Pantry"},{item:"spinach",qty:"3 oz",aisle:"Produce"},{item:"bell peppers",qty:"1",aisle:"Produce"},{item:"large tortillas",qty:"8",aisle:"Grains"},{item:"olive oil",qty:"1 tbsp",aisle:"Pantry"},{item:"berries",qty:"1 pint",aisle:"Produce"},{item:"cucumber",qty:"2",aisle:"Produce"}], steps:["Cut chicken into small 1/2-inch pieces and cook in the oil in a big skillet over medium-high 7-8 min, until 165\u00b0F. Season with 1/2 tsp salt and chop finely.","Heat oven to 400\u00b0F. Chop spinach and bell pepper very small.","Mix soft cream cheese, cheddar, ranch seasoning, spinach, pepper, and the shredded chicken.","Spread a thin layer over each tortilla right to the edges and roll up tight.","Slice each roll into 1-inch pinwheels, lay on an oiled sheet pan, and bake 10-12 min until the edges crisp and the cheese melts.","Serve with berries and cucumber rounds."], baby:"Pinwheels cut into small pieces (cooled), quartered berries, peeled cucumber sticks.", quick:"Short on time? Use a rotisserie chicken, finely shredded (saves ~12 min).", kid:"Pinwheels look like little snails \u2014 line them up on her plate in a row." },
  { id: 317, name: "Turkey Taco Boats", time: "35 min", protein: "3 lbs ground turkey", emoji: "\u26f5", tags: ["turkey","tortilla","mexican","kids"], ingredients: [{item:"ground turkey",qty:"3 lbs",aisle:"Proteins"},{item:"taco seasoning",qty:"3 tbsp",aisle:"Pantry"},{item:"mini tortilla bowls",qty:"24",aisle:"Grains"},{item:"refried beans",qty:"1 can (16 oz)",aisle:"Canned"},{item:"shredded Mexican blend",qty:"2 cups",aisle:"Dairy"},{item:"lettuce",qty:"1 head",aisle:"Produce"},{item:"tomatoes",qty:"2",aisle:"Produce"},{item:"sour cream",qty:"1 cup",aisle:"Dairy"},{item:"corn",qty:"2 cups",aisle:"Frozen"}], steps:["Heat oven to 375\u00b0F.","Brown turkey in a big skillet over medium-high 8-10 min until no pink remains (165\u00b0F). Stir in taco seasoning and 3/4 cup water and simmer 5 min.","Set mini tortilla bowls on a sheet pan. Spread a spoon of refried beans in the bottom of each.","Fill with turkey and top with cheese. Bake 6-8 min until the cheese melts and the edges crisp.","Shred lettuce, dice tomatoes, and microwave corn 3 min.","Top boats with lettuce, tomato, corn, and sour cream."], baby:"Crumble a boat into small pieces with soft beans, turkey, and corn (skip crunchy edges).", quick:"Short on time? Skip baking and serve as soft tacos (saves ~8 min).", kid:"Boats! Let her 'load the cargo' \u2014 corn and cheese on her own boat." },
  { id: 318, name: "Porcupine Meatballs & Mashed Potatoes", time: "45 min", protein: "3 lbs ground beef", emoji: "\ud83e\udd94", tags: ["beef","potato","kids"], ingredients: [{item:"ground beef",qty:"3 lbs",aisle:"Proteins"},{item:"white rice",qty:"3/4 cup",aisle:"Grains"},{item:"eggs",qty:"2",aisle:"Dairy"},{item:"garlic powder",qty:"1 tsp",aisle:"Pantry"},{item:"tomato sauce",qty:"2 cans (15 oz each)",aisle:"Canned"},{item:"beef broth",qty:"1 cup",aisle:"Canned"},{item:"brown sugar",qty:"1 tbsp",aisle:"Pantry"},{item:"italian seasoning",qty:"1 tsp",aisle:"Pantry"},{item:"potatoes",qty:"3 lbs",aisle:"Produce"},{item:"butter",qty:"4 tbsp",aisle:"Dairy"},{item:"milk",qty:"3/4 cup",aisle:"Dairy"},{item:"green beans",qty:"1 lb",aisle:"Produce"}], steps:["Mix beef, uncooked rice, eggs, garlic powder, and 1 1/2 tsp salt. Roll into about 32 meatballs (1 1/2 inch).","Stir tomato sauce, broth, brown sugar, and Italian seasoning in a big deep skillet and bring to a simmer.","Add meatballs in one layer, cover, and simmer on low 25-30 min, until the rice pokes out like porcupine quills and meatballs reach 160\u00b0F.","Meanwhile peel and cube potatoes, boil 15-18 min until soft, drain, and mash with butter, milk, and 1 tsp salt.","Microwave green beans with 2 tbsp water, covered, 5 min.","Serve meatballs and sauce over mashed potatoes with green beans."], baby:"Meatball broken into small soft pieces with sauce, mashed potatoes, and soft green beans.", quick:"Short on time? Use refrigerated mashed potatoes (saves ~15 min).", kid:"Show her the rice 'quills' poking out \u2014 count the porcupine's spikes before eating." },
];

// ============ DIVERSITY METADATA ============
const MEAL_META = {
  1:{cat:"plate",type:"lemon-garlic",protein:"chicken",carb:"rice"},2:{cat:"bowl",type:"stir-fry",protein:"beef",carb:"rice"},3:{cat:"bowl",type:"taco-bowl",protein:"turkey",carb:"rice"},4:{cat:"pasta",type:"one-pot-pasta",protein:"chicken",carb:"pasta"},5:{cat:"plate",type:"sheet-pan",protein:"steak",carb:"potato"},6:{cat:"handheld",type:"burrito",protein:"chicken",carb:"tortilla"},7:{cat:"skillet",type:"hash",protein:"beef",carb:"potato"},8:{cat:"pasta",type:"meatball-pasta",protein:"turkey",carb:"pasta"},9:{cat:"skillet",type:"fried-rice",protein:"eggs",carb:"rice"},10:{cat:"handheld",type:"quesadilla",protein:"chicken",carb:"tortilla"},
  11:{cat:"plate",type:"garlic-butter",protein:"chicken",carb:"potato"},12:{cat:"skillet",type:"taco-skillet",protein:"beef",carb:"rice"},13:{cat:"pasta",type:"alfredo-pasta",protein:"chicken",carb:"pasta"},14:{cat:"bake",type:"stuffed-pepper",protein:"turkey",carb:"rice"},15:{cat:"bowl",type:"fajita-bowl",protein:"steak",carb:"rice"},16:{cat:"skillet",type:"fried-rice",protein:"chicken",carb:"rice"},17:{cat:"bowl",type:"stir-fry",protein:"beef",carb:"rice"},18:{cat:"handheld",type:"burger",protein:"turkey",carb:"potato"},19:{cat:"soup",type:"tortilla-soup",protein:"chicken",carb:"tortilla"},20:{cat:"skillet",type:"pasta-skillet",protein:"beef",carb:"pasta"},
  21:{cat:"handheld",type:"wrap",protein:"chicken",carb:"tortilla"},22:{cat:"bowl",type:"cheese-bowl",protein:"steak",carb:"rice"},23:{cat:"soup",type:"chili",protein:"turkey",carb:"bread"},24:{cat:"pasta",type:"chicken-parm",protein:"chicken",carb:"pasta"},25:{cat:"handheld",type:"burrito",protein:"eggs",carb:"tortilla"},26:{cat:"bake",type:"casserole",protein:"chicken",carb:"rice"},27:{cat:"handheld",type:"taco",protein:"beef",carb:"tortilla"},28:{cat:"pasta",type:"pesto-pasta",protein:"chicken",carb:"pasta"},29:{cat:"plate",type:"steak-tips",protein:"steak",carb:"rice"},30:{cat:"handheld",type:"sloppy-joe",protein:"turkey",carb:"bread"},
  31:{cat:"bowl",type:"teriyaki-bowl",protein:"chicken",carb:"rice"},32:{cat:"bowl",type:"enchilada-bowl",protein:"beef",carb:"rice"},33:{cat:"pasta",type:"cream-pasta",protein:"chicken",carb:"pasta"},34:{cat:"skillet",type:"hash",protein:"steak",carb:"potato"},35:{cat:"pasta",type:"taco-pasta",protein:"turkey",carb:"pasta"},36:{cat:"plate",type:"sheet-pan",protein:"chicken",carb:"potato"},37:{cat:"bake",type:"stuffed-pepper",protein:"beef",carb:"rice"},38:{cat:"breakfast",type:"scramble",protein:"eggs",carb:"bread"},39:{cat:"bowl",type:"burrito-bowl",protein:"chicken",carb:"rice"},40:{cat:"bowl",type:"stir-fry",protein:"beef",carb:"rice"},
  41:{cat:"handheld",type:"wrap",protein:"chicken",carb:"tortilla"},42:{cat:"skillet",type:"hash",protein:"turkey",carb:"potato"},43:{cat:"handheld",type:"quesadilla",protein:"beef",carb:"tortilla"},44:{cat:"bake",type:"casserole",protein:"chicken",carb:"rice"},45:{cat:"handheld",type:"quesadilla",protein:"steak",carb:"tortilla"},46:{cat:"pasta",type:"cream-pasta",protein:"turkey",carb:"pasta"},47:{cat:"bowl",type:"honey-bowl",protein:"chicken",carb:"rice"},48:{cat:"pasta",type:"stroganoff",protein:"beef",carb:"pasta"},49:{cat:"handheld",type:"quesadilla",protein:"turkey",carb:"tortilla"},50:{cat:"bowl",type:"pot-pie",protein:"chicken",carb:"bread"},
  51:{cat:"plate",type:"roasted",protein:"chicken",carb:"potato"},52:{cat:"bake",type:"shepherds",protein:"beef",carb:"potato"},53:{cat:"bake",type:"baked-pasta",protein:"beef",carb:"pasta"},54:{cat:"breakfast",type:"pancakes",protein:"eggs",carb:"bread"},55:{cat:"plate",type:"honey-garlic",protein:"chicken",carb:"rice"},56:{cat:"bake",type:"baked-pasta",protein:"beef",carb:"pasta"},57:{cat:"bowl",type:"korean-bowl",protein:"beef",carb:"rice"},58:{cat:"bake",type:"meatloaf",protein:"turkey",carb:"potato"},59:{cat:"soup",type:"noodle-soup",protein:"chicken",carb:"pasta"},60:{cat:"plate",type:"steak-pasta",protein:"steak",carb:"pasta"},
  61:{cat:"plate",type:"garlic-butter-quick",protein:"chicken",carb:"rice"},62:{cat:"breakfast",type:"egg-stack",protein:"eggs",carb:"bread"},63:{cat:"bowl",type:"quick-bowl",protein:"beef",carb:"rice"},64:{cat:"handheld",type:"wrap",protein:"turkey",carb:"tortilla"},65:{cat:"plate",type:"caprese",protein:"chicken",carb:"bread"},66:{cat:"bowl",type:"breakfast-bowl",protein:"eggs",carb:"rice"},67:{cat:"bowl",type:"steak-salad",protein:"steak",carb:"bread"},68:{cat:"pasta",type:"ranch-pasta",protein:"chicken",carb:"pasta"},69:{cat:"handheld",type:"nachos",protein:"beef",carb:"tortilla"},70:{cat:"plate",type:"honey-mustard",protein:"chicken",carb:"potato"},
  71:{cat:"pasta",type:"piccata",protein:"chicken",carb:"pasta"},72:{cat:"pasta",type:"ragu",protein:"beef",carb:"pasta"},73:{cat:"bowl",type:"tikka",protein:"chicken",carb:"rice"},74:{cat:"bowl",type:"bulgogi",protein:"beef",carb:"rice"},75:{cat:"plate",type:"souvlaki",protein:"chicken",carb:"bread"},76:{cat:"pasta",type:"yakisoba",protein:"chicken",carb:"pasta"},77:{cat:"plate",type:"gyros",protein:"chicken",carb:"rice"},78:{cat:"handheld",type:"carne-asada",protein:"steak",carb:"tortilla"},79:{cat:"pasta",type:"pad-thai",protein:"chicken",carb:"pasta"},80:{cat:"plate",type:"cacciatore",protein:"chicken",carb:"bread"},
  81:{cat:"bowl",type:"bibimbap",protein:"beef",carb:"rice"},82:{cat:"handheld",type:"fajita",protein:"chicken",carb:"tortilla"},83:{cat:"bowl",type:"chorizo-rice",protein:"turkey",carb:"rice"},84:{cat:"pasta",type:"chow-mein",protein:"chicken",carb:"pasta"},85:{cat:"pasta",type:"cajun-pasta",protein:"chicken",carb:"pasta"},86:{cat:"plate",type:"baked-potato",protein:"beef",carb:"potato"},87:{cat:"handheld",type:"slider",protein:"chicken",carb:"bread"},88:{cat:"breakfast",type:"waffles",protein:"eggs",carb:"bread"},89:{cat:"skillet",type:"cheeseburger-rice",protein:"beef",carb:"rice"},90:{cat:"bowl",type:"shawarma",protein:"chicken",carb:"rice"},
  91:{cat:"bake",type:"zucchini-boat",protein:"turkey",carb:"bread"},92:{cat:"plate",type:"steak-frites",protein:"steak",carb:"potato"},93:{cat:"handheld",type:"lettuce-wrap",protein:"chicken",carb:"rice"},94:{cat:"plate",type:"drumsticks",protein:"chicken",carb:"potato"},95:{cat:"pasta",type:"lo-mein",protein:"beef",carb:"pasta"},96:{cat:"bake",type:"ranch-bake",protein:"chicken",carb:"potato"},97:{cat:"bowl",type:"orange-chicken",protein:"chicken",carb:"rice"},98:{cat:"pasta",type:"lemon-orzo",protein:"chicken",carb:"pasta"},99:{cat:"pasta",type:"goulash",protein:"beef",carb:"pasta"},100:{cat:"plate",type:"chicken-waffle",protein:"chicken",carb:"bread"},101:{cat:"plate",type:"marsala",protein:"chicken",carb:"potato"},102:{cat:"pasta",type:"salisbury",protein:"beef",carb:"pasta"},103:{cat:"handheld",type:"enchilada",protein:"chicken",carb:"tortilla"},104:{cat:"pasta",type:"shells",protein:"beef",carb:"pasta"},105:{cat:"pasta",type:"fajita",protein:"chicken",carb:"pasta"},106:{cat:"skillet",type:"cabbage",protein:"turkey",carb:"rice"},107:{cat:"plate",type:"tender",protein:"chicken",carb:"potato"},108:{cat:"handheld",type:"taco",protein:"beef",carb:"potato"},109:{cat:"bake",type:"alfredo",protein:"chicken",carb:"pasta"},110:{cat:"skillet",type:"pepper",protein:"steak",carb:"rice"},111:{cat:"pasta",type:"tetrazzini",protein:"turkey",carb:"pasta"},112:{cat:"handheld",type:"quesadilla",protein:"chicken",carb:"tortilla"},113:{cat:"pasta",type:"chili-mac",protein:"beef",carb:"pasta"},114:{cat:"bake",type:"cordon",protein:"chicken",carb:"potato"},115:{cat:"handheld",type:"gyro",protein:"beef",carb:"bread"},116:{cat:"plate",type:"dumpling",protein:"chicken",carb:"bread"},117:{cat:"handheld",type:"taco",protein:"beef",carb:"tortilla"},118:{cat:"pasta",type:"caprese",protein:"chicken",carb:"pasta"},119:{cat:"skillet",type:"shepherd",protein:"turkey",carb:"potato"},120:{cat:"handheld",type:"tinga",protein:"chicken",carb:"tortilla"},121:{cat:"skillet",type:"pilaf",protein:"beef",carb:"rice"},122:{cat:"pasta",type:"florentine",protein:"chicken",carb:"pasta"},123:{cat:"bake",type:"sloppy",protein:"beef",carb:"potato"},124:{cat:"pasta",type:"pepper",protein:"chicken",carb:"pasta"},125:{cat:"skillet",type:"lettuce",protein:"beef",carb:"rice"},126:{cat:"pasta",type:"pot-pie",protein:"chicken",carb:"pasta"},127:{cat:"handheld",type:"quesadilla",protein:"steak",carb:"tortilla"},128:{cat:"soup",type:"soup",protein:"chicken",carb:"rice"},129:{cat:"handheld",type:"empanada",protein:"beef",carb:"bread"},130:{cat:"plate",type:"suya",protein:"chicken",carb:"rice"},131:{cat:"pasta",type:"stroganoff",protein:"turkey",carb:"pasta"},132:{cat:"plate",type:"adobo",protein:"chicken",carb:"rice"},133:{cat:"skillet",type:"cheesesteak",protein:"steak",carb:"bread"},134:{cat:"bake",type:"divan",protein:"chicken",carb:"rice"},135:{cat:"skillet",type:"picadillo",protein:"beef",carb:"rice"},136:{cat:"pasta",type:"parm",protein:"chicken",carb:"pasta"},137:{cat:"soup",type:"soup",protein:"turkey",carb:"rice"},138:{cat:"bake",type:"ranch",protein:"chicken",carb:"potato"},139:{cat:"pasta",type:"lo-mein",protein:"steak",carb:"pasta"},140:{cat:"bake",type:"pepper",protein:"chicken",carb:"rice"},141:{cat:"handheld",type:"misc",protein:"beef",carb:"rice"},142:{cat:"plate",type:"schnitzel",protein:"chicken",carb:"potato"},143:{cat:"handheld",type:"enchilada",protein:"turkey",carb:"rice"},144:{cat:"pasta",type:"misc",protein:"steak",carb:"pasta"},145:{cat:"plate",type:"milanese",protein:"chicken",carb:"bread"},146:{cat:"pasta",type:"goulash",protein:"beef",carb:"pasta"},147:{cat:"plate",type:"katsu",protein:"chicken",carb:"rice"},148:{cat:"skillet",type:"cabbage",protein:"beef",carb:"rice"},149:{cat:"handheld",type:"pesto",protein:"chicken",carb:"bread"},150:{cat:"handheld",type:"taco",protein:"turkey",carb:"potato"},151:{cat:"plate",type:"dirty-rice",protein:"chicken",carb:"rice"},152:{cat:"bowl",type:"queso",protein:"beef",carb:"rice"},153:{cat:"bowl",type:"greek",protein:"chicken",carb:"rice"},154:{cat:"handheld",type:"nacho",protein:"beef",carb:"tortilla"},155:{cat:"pasta",type:"shells",protein:"chicken",carb:"pasta"},156:{cat:"bowl",type:"bbq-meatball",protein:"beef",carb:"rice"},157:{cat:"pasta",type:"burrito-mac",protein:"chicken",carb:"pasta"},158:{cat:"bowl",type:"burrito-bowl",protein:"steak",carb:"rice"},159:{cat:"pasta",type:"tuscan",protein:"chicken",carb:"pasta"},160:{cat:"handheld",type:"ranch-burger",protein:"turkey",carb:"bread"},161:{cat:"pasta",type:"ramen",protein:"beef",carb:"pasta"},162:{cat:"plate",type:"pot-sticker",protein:"chicken",carb:"rice"},163:{cat:"handheld",type:"taquito",protein:"chicken",carb:"tortilla"},164:{cat:"plate",type:"steak-bite",protein:"steak",carb:"potato"},165:{cat:"soup",type:"enchilada-soup",protein:"chicken",carb:"rice"},166:{cat:"plate",type:"kofta",protein:"beef",carb:"rice"},167:{cat:"skillet",type:"hibachi",protein:"chicken",carb:"rice"},168:{cat:"handheld",type:"pesto-sub",protein:"turkey",carb:"bread"},169:{cat:"handheld",type:"tostada",protein:"beef",carb:"tortilla"},170:{cat:"handheld",type:"parm-wrap",protein:"chicken",carb:"tortilla"},171:{cat:"plate",type:"teriyaki-skewer",protein:"steak",carb:"rice"},172:{cat:"pasta",type:"buffalo-mac",protein:"chicken",carb:"pasta"},173:{cat:"skillet",type:"turkey-fried-rice",protein:"turkey",carb:"rice"},174:{cat:"handheld",type:"french-dip",protein:"beef",carb:"bread"},175:{cat:"handheld",type:"crunch-wrap",protein:"chicken",carb:"tortilla"},176:{cat:"handheld",type:"pizza",protein:"chicken",carb:"bread"},177:{cat:"handheld",type:"calzone",protein:"beef",carb:"bread"},178:{cat:"handheld",type:"french-bread-pizza",protein:"turkey",carb:"bread"},179:{cat:"bake",type:"pizza-pasta",protein:"beef",carb:"pasta"},180:{cat:"handheld",type:"patty-melt",protein:"beef",carb:"bread"},181:{cat:"handheld",type:"chicken-melt",protein:"chicken",carb:"bread"},182:{cat:"handheld",type:"steak-panini",protein:"steak",carb:"bread"},183:{cat:"handheld",type:"turkey-panini",protein:"turkey",carb:"bread"},184:{cat:"soup",type:"wedding-soup",protein:"turkey",carb:"pasta"},185:{cat:"soup",type:"cheeseburger-soup",protein:"beef",carb:"potato"},186:{cat:"soup",type:"gnocchi-soup",protein:"chicken",carb:"potato"},187:{cat:"soup",type:"taco-soup",protein:"beef",carb:"rice"},188:{cat:"soup",type:"wild-rice-soup",protein:"chicken",carb:"rice"},
  189:{cat:"plate",type:"pot-roast",protein:"beef",carb:"potato"},190:{cat:"bowl",type:"barbacoa-bowl",protein:"beef",carb:"rice"},191:{cat:"handheld",type:"italian-beef",protein:"beef",carb:"bread"},192:{cat:"plate",type:"swiss-steak",protein:"steak",carb:"potato"},193:{cat:"pasta",type:"swedish-meatballs",protein:"beef",carb:"pasta"},194:{cat:"bowl",type:"mongolian-beef",protein:"steak",carb:"rice"},195:{cat:"soup",type:"beef-stew",protein:"beef",carb:"bread"},196:{cat:"bowl",type:"beef-tips",protein:"beef",carb:"rice"},197:{cat:"soup",type:"beef-chili",protein:"beef",carb:"bread"},198:{cat:"handheld",type:"crock-fajitas",protein:"steak",carb:"tortilla"},199:{cat:"soup",type:"beef-enchilada-soup",protein:"beef",carb:"rice"},200:{cat:"bowl",type:"butter-chicken",protein:"chicken",carb:"rice"},201:{cat:"handheld",type:"salsa-chicken-tacos",protein:"chicken",carb:"tortilla"},202:{cat:"handheld",type:"pulled-chicken",protein:"chicken",carb:"bread"},203:{cat:"pasta",type:"creamy-italian-chicken",protein:"chicken",carb:"pasta"},204:{cat:"soup",type:"white-chili",protein:"chicken",carb:"bread"},205:{cat:"plate",type:"maple-dijon",protein:"chicken",carb:"potato"},206:{cat:"bowl",type:"moroccan-chicken",protein:"chicken",carb:"rice"},207:{cat:"soup",type:"chicken-chowder",protein:"chicken",carb:"potato"},208:{cat:"soup",type:"pozole",protein:"chicken",carb:"tortilla"},209:{cat:"bake",type:"chicken-stuffing",protein:"chicken",carb:"bread"},210:{cat:"bowl",type:"ranch-butter-chicken",protein:"chicken",carb:"rice"},211:{cat:"bake",type:"enchilada-stack",protein:"chicken",carb:"tortilla"},212:{cat:"soup",type:"street-corn-chowder",protein:"chicken",carb:"potato"},213:{cat:"soup",type:"lasagna-soup",protein:"turkey",carb:"pasta"},214:{cat:"soup",type:"stuffed-pepper-soup",protein:"turkey",carb:"rice"},215:{cat:"soup",type:"minestrone",protein:"turkey",carb:"pasta"},216:{cat:"handheld",type:"sloppy-joes-crock",protein:"turkey",carb:"bread"},217:{cat:"breakfast",type:"breakfast-casserole",protein:"eggs",carb:"potato"},218:{cat:"breakfast",type:"french-toast-casserole",protein:"eggs",carb:"bread"},
  219:{cat:"plate",type:"greek-lemon-chicken",protein:"chicken",carb:"potato"},220:{cat:"bowl",type:"sesame-chicken",protein:"chicken",carb:"rice"},221:{cat:"bowl",type:"peanut-chicken",protein:"chicken",carb:"rice"},222:{cat:"handheld",type:"hawaiian-sliders",protein:"chicken",carb:"bread"},223:{cat:"plate",type:"chicken-gravy",protein:"chicken",carb:"potato"},224:{cat:"handheld",type:"chicken-philly",protein:"chicken",carb:"bread"},225:{cat:"bowl",type:"jambalaya",protein:"chicken",carb:"rice"},226:{cat:"pasta",type:"chicken-spaghetti",protein:"chicken",carb:"pasta"},227:{cat:"plate",type:"bacon-ranch-potatoes",protein:"chicken",carb:"potato"},228:{cat:"bowl",type:"korean-beef",protein:"beef",carb:"rice"},229:{cat:"pasta",type:"beef-rigatoni",protein:"beef",carb:"pasta"},230:{cat:"plate",type:"crock-meatloaf",protein:"beef",carb:"potato"},231:{cat:"handheld",type:"bbq-beef",protein:"beef",carb:"bread"},232:{cat:"bowl",type:"pepper-steak",protein:"steak",carb:"rice"},233:{cat:"bake",type:"crock-lasagna",protein:"beef",carb:"pasta"},234:{cat:"bake",type:"beef-potato-casserole",protein:"beef",carb:"potato"},235:{cat:"handheld",type:"greek-beef-pitas",protein:"beef",carb:"bread"},236:{cat:"pasta",type:"turkey-bolognese",protein:"turkey",carb:"pasta"},237:{cat:"bake",type:"crock-stuffed-peppers",protein:"turkey",carb:"rice"},238:{cat:"bowl",type:"teriyaki-meatballs",protein:"turkey",carb:"rice"},
  239:{cat:"bowl",type:"sp-honey-garlic",protein:"chicken",carb:"rice"},240:{cat:"plate",type:"sp-italian-chicken",protein:"chicken",carb:"potato"},241:{cat:"plate",type:"sp-parm-tenders",protein:"chicken",carb:"potato"},242:{cat:"plate",type:"sp-bbq-chicken",protein:"chicken",carb:"potato"},243:{cat:"handheld",type:"sp-greek-pitas",protein:"chicken",carb:"bread"},244:{cat:"handheld",type:"sp-fajitas",protein:"chicken",carb:"tortilla"},245:{cat:"bowl",type:"sp-hawaiian",protein:"chicken",carb:"rice"},246:{cat:"pasta",type:"sp-gnocchi",protein:"chicken",carb:"pasta"},247:{cat:"bowl",type:"sp-beef-broccoli",protein:"steak",carb:"rice"},248:{cat:"plate",type:"sp-mini-meatloaves",protein:"beef",carb:"potato"},249:{cat:"handheld",type:"sp-sliders",protein:"beef",carb:"bread"},250:{cat:"bake",type:"sp-meatball-parm",protein:"turkey",carb:"bread"},251:{cat:"bowl",type:"sp-sesame-meatballs",protein:"turkey",carb:"rice"},252:{cat:"bowl",type:"sp-cajun",protein:"chicken",carb:"rice"},253:{cat:"plate",type:"sp-pizza-chicken",protein:"chicken",carb:"bread"},254:{cat:"breakfast",type:"sp-breakfast-hash",protein:"eggs",carb:"potato"},255:{cat:"breakfast",type:"sp-egg-sandwiches",protein:"eggs",carb:"bread"},256:{cat:"bowl",type:"sp-teriyaki-steak",protein:"steak",carb:"rice"},257:{cat:"handheld",type:"sp-quesadillas",protein:"chicken",carb:"tortilla"},258:{cat:"bowl",type:"sp-tandoori",protein:"chicken",carb:"rice"},259:{cat:"handheld",type:"gr-cheeseburgers",protein:"beef",carb:"bread"},260:{cat:"plate",type:"gr-bbq-chicken",protein:"chicken",carb:"bread"},261:{cat:"bowl",type:"gr-chicken-kabobs",protein:"chicken",carb:"rice"},262:{cat:"plate",type:"gr-greek-orzo",protein:"chicken",carb:"pasta"},263:{cat:"handheld",type:"gr-street-tacos",protein:"chicken",carb:"tortilla"},264:{cat:"bowl",type:"gr-huli-huli",protein:"chicken",carb:"rice"},265:{cat:"handheld",type:"gr-chicken-club",protein:"chicken",carb:"bread"},266:{cat:"plate",type:"gr-lemon-pepper",protein:"chicken",carb:"potato"},267:{cat:"plate",type:"gr-ranch-chicken",protein:"chicken",carb:"potato"},268:{cat:"plate",type:"gr-bbq-pizza",protein:"chicken",carb:"bread"},269:{cat:"handheld",type:"gr-shawarma-wraps",protein:"chicken",carb:"tortilla"},270:{cat:"pasta",type:"gr-italian-pasta",protein:"chicken",carb:"pasta"},271:{cat:"handheld",type:"gr-hot-dogs",protein:"beef",carb:"bread"},272:{cat:"bowl",type:"gr-beef-kabobs",protein:"steak",carb:"rice"},273:{cat:"bowl",type:"gr-chimichurri",protein:"steak",carb:"rice"},274:{cat:"plate",type:"gr-ribeye",protein:"steak",carb:"potato"},275:{cat:"breakfast",type:"gr-steak-eggs",protein:"steak",carb:"potato"},276:{cat:"plate",type:"gr-steak-mac",protein:"steak",carb:"pasta"},277:{cat:"handheld",type:"gr-teriyaki-turkey-burgers",protein:"turkey",carb:"bread"},278:{cat:"handheld",type:"gr-greek-turkey-burgers",protein:"turkey",carb:"bread"},279:{cat:"handheld",type:"fz-burritos",protein:"beef",carb:"tortilla"},280:{cat:"bake",type:"fz-enchiladas",protein:"chicken",carb:"tortilla"},281:{cat:"pasta",type:"fz-turkey-meatballs",protein:"turkey",carb:"pasta"},282:{cat:"bake",type:"fz-pot-pie",protein:"chicken",carb:"bread"},283:{cat:"bake",type:"fz-lasagna-rollups",protein:"beef",carb:"pasta"},284:{cat:"plate",type:"fz-nuggets",protein:"chicken",carb:"potato"},285:{cat:"bowl",type:"fz-teriyaki-kit",protein:"chicken",carb:"rice"},286:{cat:"handheld",type:"fz-bbq-meatball-sliders",protein:"beef",carb:"bread"},287:{cat:"handheld",type:"fz-egg-rolls",protein:"turkey",carb:"tortilla"},288:{cat:"bowl",type:"fz-beef-broccoli-kit",protein:"steak",carb:"rice"},289:{cat:"plate",type:"fz-twice-baked",protein:"chicken",carb:"potato"},290:{cat:"handheld",type:"fz-stromboli",protein:"steak",carb:"bread"},291:{cat:"bake",type:"fz-chicken-mac",protein:"chicken",carb:"pasta"},292:{cat:"breakfast",type:"fz-french-toast-sticks",protein:"eggs",carb:"bread"},293:{cat:"bowl",type:"fz-sweet-sour-meatballs",protein:"turkey",carb:"rice"},294:{cat:"handheld",type:"fz-hand-pies",protein:"beef",carb:"bread"},295:{cat:"breakfast",type:"fz-egg-muffins",protein:"eggs",carb:"potato"},296:{cat:"bowl",type:"fz-coconut-curry",protein:"chicken",carb:"rice"},297:{cat:"handheld",type:"fz-fajita-kit",protein:"chicken",carb:"tortilla"},298:{cat:"soup",type:"fz-veg-beef-soup",protein:"beef",carb:"potato"},
  299:{cat:"handheld",type:"kids-taco-bar",protein:"beef",carb:"tortilla"},300:{cat:"handheld",type:"kids-muffin-pizzas",protein:"turkey",carb:"bread"},301:{cat:"pasta",type:"kids-wagon-wheels",protein:"beef",carb:"pasta"},302:{cat:"plate",type:"kids-meatloaf-cupcakes",protein:"turkey",carb:"potato"},303:{cat:"handheld",type:"kids-corn-dog-muffins",protein:"beef",carb:"bread"},304:{cat:"bowl",type:"kids-rice-balls",protein:"chicken",carb:"rice"},305:{cat:"soup",type:"kids-alphabet-soup",protein:"turkey",carb:"pasta"},306:{cat:"plate",type:"kids-drumsticks",protein:"chicken",carb:"potato"},307:{cat:"pasta",type:"kids-butter-noodles",protein:"chicken",carb:"pasta"},308:{cat:"pasta",type:"kids-hidden-veggie",protein:"turkey",carb:"pasta"},309:{cat:"handheld",type:"kids-pizza-quesadillas",protein:"chicken",carb:"tortilla"},310:{cat:"bake",type:"kids-pot-pie-cups",protein:"chicken",carb:"bread"},311:{cat:"pasta",type:"kids-cheeseburger-pasta",protein:"beef",carb:"pasta"},312:{cat:"breakfast",type:"kids-pancake-muffins",protein:"eggs",carb:"bread"},313:{cat:"bowl",type:"kids-popcorn-chicken",protein:"chicken",carb:"rice"},314:{cat:"handheld",type:"kids-steak-sliders",protein:"steak",carb:"bread"},315:{cat:"breakfast",type:"kids-breakfast-pizza",protein:"eggs",carb:"bread"},316:{cat:"handheld",type:"kids-pinwheels",protein:"chicken",carb:"tortilla"},317:{cat:"handheld",type:"kids-taco-boats",protein:"turkey",carb:"tortilla"},318:{cat:"plate",type:"kids-porcupine-meatballs",protein:"beef",carb:"potato"}};

// ============ DIVERSITY PICKER ============
// Cuisine tags we want to keep varied (not stack multiple Italian, Mexican, etc.)
const CUISINE_TAGS = ["italian","mexican","asian","korean","japanese","chinese","thai","indian","greek","french","middle-eastern","cajun"];

function cuisineOf(meal) {
  return meal.tags.find(t => CUISINE_TAGS.includes(t)) || null;
}

function tryPick(meal, picked, counts, caps) {
  const meta = MEAL_META[meal.id];
  if (caps.cat      && (counts.cat[meta.cat]         || 0) >= caps.cat)      return false;
  if (caps.type     && (counts.type[meta.type]       || 0) >= caps.type)     return false;
  if (caps.protein  && (counts.protein[meta.protein] || 0) >= caps.protein)  return false;
  if (caps.carb     && (counts.carb[meta.carb]       || 0) >= caps.carb)     return false;
  const cuisine = cuisineOf(meal);
  if (cuisine && caps.cuisine && (counts.cuisine[cuisine] || 0) >= caps.cuisine) return false;
  picked.push(meal);
  counts.cat[meta.cat]         = (counts.cat[meta.cat]         || 0) + 1;
  counts.type[meta.type]       = (counts.type[meta.type]       || 0) + 1;
  counts.protein[meta.protein] = (counts.protein[meta.protein] || 0) + 1;
  counts.carb[meta.carb]       = (counts.carb[meta.carb]       || 0) + 1;
  if (cuisine) counts.cuisine[cuisine] = (counts.cuisine[cuisine] || 0) + 1;
  return true;
}

function pickDiverseWeek(excludeIds = [], keepIds = []) {
  // Start with meals the user wants to keep (filtering against exclude list)
  const keepers = MEALS.filter(m => keepIds.includes(m.id) && !excludeIds.includes(m.id));
  const pool = MEALS.filter(m => !excludeIds.includes(m.id) && !keepIds.includes(m.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const picked = [...keepers]; // seed with keepers
  const counts = { cat: {}, type: {}, protein: {}, carb: {}, cuisine: {} };
  // Update counts to reflect keepers so diversity logic respects them
  keepers.forEach(m => {
    const meta = MEAL_META[m.id] || {};
    if (meta.cat) counts.cat[meta.cat] = (counts.cat[meta.cat] || 0) + 1;
    if (meta.type) counts.type[meta.type] = (counts.type[meta.type] || 0) + 1;
    if (meta.protein) counts.protein[meta.protein] = (counts.protein[meta.protein] || 0) + 1;
    if (meta.carb) counts.carb[meta.carb] = (counts.carb[meta.carb] || 0) + 1;
    const cuisine = m.tags.find(t => ["italian","mexican","chinese","japanese","korean","thai","indian","greek","french","middle-eastern","cajun","asian"].includes(t));
    if (cuisine) counts.cuisine[cuisine] = (counts.cuisine[cuisine] || 0) + 1;
  });

  // Step 1: Guarantee at least TWO quick meals for busy nights (counting keepers)
  let quickCount = keepers.filter(m => m.tags.includes("quick")).length;
  if (quickCount < 2) {
    const quicks = shuffled.filter(m => m.tags.includes("quick"));
    for (const m of quicks) {
      if (quickCount >= 2) break;
      if (tryPick(m, picked, counts, { cat: 2, type: 1, protein: 4, carb: 3, cuisine: 2 })) quickCount++;
    }
  }

  // Step 2: Strict pass — diverse cats, proteins, carbs, cuisines
  for (const m of shuffled) {
    if (picked.length >= 10) break;
    if (picked.find(p => p.id === m.id)) continue;
    tryPick(m, picked, counts, { cat: 2, type: 1, protein: 4, carb: 3, cuisine: 2 });
  }

  // Step 3: Relax cuisine + cat caps if still short
  for (const m of shuffled) {
    if (picked.length >= 10) break;
    if (picked.find(p => p.id === m.id)) continue;
    tryPick(m, picked, counts, { type: 1, protein: 5, carb: 4 });
  }

  // Step 4: Fill any remaining spots (just avoid exact type duplicates)
  for (const m of shuffled) {
    if (picked.length >= 10) break;
    if (picked.find(p => p.id === m.id)) continue;
    tryPick(m, picked, counts, { type: 1 });
  }

  // Step 5: Last resort — fill whatever
  for (const m of shuffled) {
    if (picked.length >= 10) break;
    if (picked.find(p => p.id === m.id)) continue;
    picked.push(m);
  }

  return picked.map(m => m.id);
}

// ============ MEAL FILTERS (Step 1: shuffle / swap / plan my week) ============
// Chips in the same group = "either"; different groups = "both".
const MEAL_FILTER_GROUPS = [
  { key: "style", label: "Style", opts: [["quick","\u26A1 Quick"],["crockpot","\uD83C\uDF72 Crockpot"],["sheetpan","\uD83D\uDD25 Sheet Pan"],["grill","\uD83C\uDF56 Grill"],["freezer","\u2744\uFE0F Freezer"],["soup","\uD83E\uDD63 Soup"],["kids","\uD83E\uDDD2 Kid favorites"]] },
  { key: "protein", label: "Protein", opts: [["chicken","Chicken"],["beef","Beef"],["steak","Steak"],["turkey","Turkey"],["eggs","Eggs"]] },
  { key: "carb", label: "Side", opts: [["rice","Rice"],["pasta","Pasta"],["potato","Potato"],["tortilla","Tortilla"],["bread","Bread"]] },
  { key: "cuisine", label: "Cuisine", opts: [["mexican","Mexican"],["italian","Italian"],["asian","Asian"]] },
];
const ASIAN_TAGS = ["asian","chinese","japanese","korean","thai"];
function mealMatchesOpt(meal, group, opt) {
  const meta = MEAL_META[meal.id] || {};
  if (group === "style") return opt === "soup" ? meta.cat === "soup" : meal.tags.includes(opt);
  if (group === "protein") return meta.protein === opt || meal.tags.includes(opt);
  if (group === "carb") return meta.carb === opt || meal.tags.includes(opt);
  if (group === "cuisine") return opt === "asian" ? meal.tags.some(t => ASIAN_TAGS.includes(t)) : meal.tags.includes(opt);
  return true;
}
function filtersActive(f) { return !!(f && f.on && f.picks && f.picks.length); }
function mealPassesFilters(meal, f) {
  if (!filtersActive(f)) return true;
  const byGroup = {};
  f.picks.forEach(k => { const [g, o] = k.split(":"); (byGroup[g] = byGroup[g] || []).push(o); });
  return Object.entries(byGroup).every(([g, opts]) => opts.some(o => mealMatchesOpt(meal, g, o)));
}
function filterLabel(k) {
  const [g, o] = k.split(":");
  const grp = MEAL_FILTER_GROUPS.find(x => x.key === g);
  const opt = grp && grp.opts.find(x => x[0] === o);
  return opt ? opt[1] : o;
}

// ============ AISLE ORDER ============
const AISLE_ORDER = ["Proteins","Produce","Dairy","Grains","Canned","Frozen","Pantry"];
const AISLE_EMOJI = {Proteins:"\uD83E\uDD69",Produce:"\uD83E\uDD55",Dairy:"\uD83E\uDDC0",Grains:"\uD83C\uDF5E",Canned:"\uD83E\uDD6B",Frozen:"\u2744\uFE0F",Pantry:"\uD83E\uDDC2"};

// Guess which aisle a free-text shopping item belongs to. Returns aisle name or null.
function guessAisle(text) {
  const t = (text || "").toLowerCase().trim();
  if (!t) return null;
  const rules = [
    { aisle: "Proteins", words: ["chicken","beef","steak","turkey","pork","ground","sausage","bacon","ham","tofu","egg","drumstick","tenderloin","sirloin","ribeye","meatball","fish","salmon","tuna","shrimp","tilapia","cod"] },
    { aisle: "Produce", words: ["apple","banana","orange","lemon","lime","berry","berries","strawberr","blueberr","grape","melon","pear","peach","plum","mango","avocado","tomato","potato","onion","garlic","ginger","carrot","celery","broccoli","cauliflower","spinach","kale","lettuce","greens","pepper","cucumber","zucchini","squash","mushroom","corn","bean sprout","cabbage","herb","basil","cilantro","parsley","dill","mint","scallion","green onion","shallot","leek","fruit","veggie","vegetable","salad","grapes","cherr"] },
    { aisle: "Dairy", words: ["milk","cheese","yogurt","butter","cream","sour cream","egg","margarine","half and half","creamer","cottage","mozzarella","cheddar","parmesan","feta","ricotta"] },
    { aisle: "Grains", words: ["bread","rice","pasta","noodle","tortilla","bagel","bun","roll","cereal","oat","flour","cracker","wrap","pita","naan","quinoa","couscous","muffin","waffle","pancake","biscuit","crouton","breadcrumb"] },
    { aisle: "Canned", words: ["can ","canned","soup","beans","sauce","broth","stock","tomato sauce","paste","salsa","tuna can","coconut milk","jar","olives","pickle","crushed tomato","diced tomato"] },
    { aisle: "Frozen", words: ["frozen","ice cream","ice","popsicle","freezer","frozen pizza","frozen veg","frozen fruit"] },
    { aisle: "Pantry", words: ["oil","vinegar","salt","pepper","sugar","spice","seasoning","ketchup","mustard","mayo","honey","syrup","peanut butter","jam","jelly","cereal","snack","chip","cookie","tea","coffee","water","soda","juice","drink","foil","wrap","bag","paper towel","napkin","toilet","detergent","soap","cleaner","dish","sponge","trash","battery","baby","diaper","wipe","formula","vitamin","medicine","sauce","dressing","stock","broth","powder","mix","extract","baking","yeast","cornstarch","breadcrumb","nuts","almond","cashew","raisin","granola","bar"] },
  ];
  // Score each aisle by keyword hits; pick best
  let best = null, bestScore = 0;
  for (const r of rules) {
    let score = 0;
    for (const w of r.words) {
      if (t.includes(w)) score += w.length; // longer matches weigh more
    }
    if (score > bestScore) { bestScore = score; best = r.aisle; }
  }
  return best;
}

const STORAGE_KEY = "meal-planner-v3";

// Emoji constants (JSX doesn't interpret \u escapes in text nodes)
const E = {
  check: "\u2713",
  minus: "\u2212",
  clock: "\u23F1",
  bullet: "\u2022",
  ellipsis: "\u2026",
  arrUp: "\u2B06",
  arrDn: "\u2B07",
  arrR: "\u2192",
  arrL: "\u2190",
  meat: "\uD83E\uDD69",
  shuffle: "\uD83D\uDD04",
  cloud: "\u2601",
  baby: "\uD83D\uDC76",
  list: "\uD83D\uDCDD",
  chef: "\uD83D\uDC68\u200D\uD83C\uDF73",
};

// Return the right emoji for a protein string like "3 lbs chicken breast"
function proteinEmoji(protein) {
  const p = protein.toLowerCase();
  if (p.includes("chicken")) return "\uD83C\uDF57";     // poultry leg
  if (p.includes("turkey"))  return "\uD83E\uDD83";     // turkey
  if (p.includes("steak") || p.includes("sirloin") || p.includes("flank") || p.includes("skirt") || p.includes("ribeye")) return "\uD83E\uDD69"; // cut of meat
  if (p.includes("beef"))    return "\uD83C\uDF54";     // burger (ground beef)
  if (p.includes("egg"))     return "\uD83E\uDD5A";     // egg
  return "\uD83E\uDD69"; // default meat
}

// Extract the numeric lbs (or egg count) from protein string like "3 lbs chicken" or "12 eggs"
function getProteinBase(protein) {
  const m = protein.match(/([\d.]+)\s*(lbs?|eggs?)/i);
  if (m) return { amount: parseFloat(m[1]), unit: m[2].toLowerCase().replace(/s$/, "") };
  return { amount: 3, unit: "lb" };
}

// Default portion options — now in SERVINGS (6oz protein per serving)
function portionOptions(protein) {
  const { unit } = getProteinBase(protein);
  if (unit === "egg") return [4, 6, 8, 10, 12, 14, 16, 18, 20]; // eggs stay as count
  return [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]; // servings
}

// Convert servings -> lbs for meats (6 oz per serving)
function servingsToLbs(servings) {
  return Math.round((servings * 6 / 16) * 4) / 4; // round to nearest 0.25 lb
}

// Grams of protein per unit (lb of meat, or per egg)
function proteinGramsPer(proteinStr) {
  const p = proteinStr.toLowerCase();
  if (p.includes("egg")) return 6;                // per egg
  if (p.includes("chicken breast")) return 115;   // per lb
  if (p.includes("ground chicken")) return 100;
  if (p.includes("ground turkey")) return 100;
  if (p.includes("ground beef")) return 95;
  if (p.includes("steak") || p.includes("sirloin") || p.includes("flank") || p.includes("skirt") || p.includes("ribeye")) return 100;
  if (p.includes("chicken")) return 110;          // generic chicken
  return 100;                                      // generic meat
}

// Calorie lookup: item (lowercase, substring match) -> { kcal per 1 of unit, unit }
// Unit types: "lb", "cup", "tbsp", "tsp", "each", "oz", "can", "jar", "bottle", "packet", "slice", "clove"
// Special: protein items priced per lb. "each" items assume standard size.
const CAL_DB = [
  // Proteins (per lb)
  { match: ["chicken breast"], per: "lb", kcal: 750 },
  { match: ["chicken tender"], per: "lb", kcal: 750 },
  { match: ["chicken cutlet"], per: "lb", kcal: 750 },
  { match: ["chicken thigh"], per: "lb", kcal: 900 },
  { match: ["chicken drumstick"], per: "lb", kcal: 760 },
  { match: ["ground chicken"], per: "lb", kcal: 700 },
  { match: ["ground turkey"], per: "lb", kcal: 760 },
  { match: ["ground beef"], per: "lb", kcal: 1200 }, // 80/20
  { match: ["steak", "sirloin", "flank", "skirt", "ribeye"], per: "lb", kcal: 1100 },
  { match: ["bacon"], per: "slice", kcal: 35 },

  // Dairy & eggs
  { match: ["eggs"], per: "each", kcal: 72 },
  { match: ["butter"], per: "tbsp", kcal: 100 },
  { match: ["heavy cream"], per: "cup", kcal: 800 },
  { match: ["sour cream"], per: "cup", kcal: 450 },
  { match: ["greek yogurt"], per: "cup", kcal: 150 },
  { match: ["milk"], per: "cup", kcal: 150 },
  { match: ["shredded cheese", "mozzarella", "cheese slice", "fresh mozzarella"], per: "cup", kcal: 440 },
  { match: ["parmesan"], per: "cup", kcal: 430 },
  { match: ["feta"], per: "cup", kcal: 400 },
  { match: ["ricotta"], per: "cup", kcal: 400 },

  // Grains & starches (per cup dry / per piece)
  { match: ["white rice", "basmati rice"], per: "cup", kcal: 675 }, // dry
  { match: ["pouch", "microwave"], per: "each", kcal: 200 }, // rice pouch
  { match: ["penne", "spaghetti", "rotini", "fettuccine", "ziti", "macaroni", "bowtie", "pappardelle", "lasagna", "orzo", "egg noodle", "lo mein", "chow mein", "yakisoba", "angel hair", "rice noodle"], per: "box", kcal: 1600 },
  { match: ["large tortilla"], per: "each", kcal: 210 },
  { match: ["tortilla"], per: "each", kcal: 140 },
  { match: ["buns", "slider"], per: "each", kcal: 150 },
  { match: ["english muffin"], per: "each", kcal: 130 },
  { match: ["pita"], per: "each", kcal: 170 },
  { match: ["sourdough", "crusty bread"], per: "loaf", kcal: 1600 },
  { match: ["waffle"], per: "each", kcal: 95 },
  { match: ["pancake mix"], per: "box", kcal: 2200 },
  { match: ["biscuit"], per: "each", kcal: 180 },
  { match: ["cornbread"], per: "box", kcal: 1500 },
  { match: ["polenta"], per: "lb", kcal: 620 },
  { match: ["breadcrumb"], per: "cup", kcal: 430 },
  { match: ["tortilla chips"], per: "bag", kcal: 1800 },

  // Potatoes (whole)
  { match: ["baby potato", "yukon potato", "russet potato"], per: "each", kcal: 110 },
  { match: ["potatoes"], per: "each", kcal: 160 },
  { match: ["sweet potato"], per: "each", kcal: 130 },
  { match: ["frozen fries"], per: "bag", kcal: 2400 },

  // Veggies
  { match: ["broccoli"], per: "head", kcal: 150 },
  { match: ["bell pepper"], per: "each", kcal: 35 },
  { match: ["carrot"], per: "each", kcal: 25 },
  { match: ["spinach"], per: "cup", kcal: 10 },
  { match: ["green bean"], per: "cup", kcal: 35 },
  { match: ["zucchini"], per: "each", kcal: 35 },
  { match: ["mushroom"], per: "cup", kcal: 20 },
  { match: ["cabbage"], per: "head", kcal: 230 },
  { match: ["cherry tomato"], per: "pint", kcal: 80 },
  { match: ["tomato"], per: "each", kcal: 25 },
  { match: ["lettuce"], per: "head", kcal: 50 },
  { match: ["cucumber"], per: "each", kcal: 45 },
  { match: ["avocado"], per: "each", kcal: 240 },
  { match: ["corn"], per: "bag", kcal: 400 },
  { match: ["peas"], per: "cup", kcal: 120 },
  { match: ["celery"], per: "stalk", kcal: 10 },
  { match: ["pear"], per: "each", kcal: 100 },
  { match: ["lemon", "lime"], per: "each", kcal: 20 },

  // Frozen items
  { match: ["frozen broccoli"], per: "bag", kcal: 280 },
  { match: ["frozen stir-fry"], per: "bag", kcal: 280 },
  { match: ["frozen veggie"], per: "bag", kcal: 280 },
  { match: ["frozen peas"], per: "cup", kcal: 120 },

  // Cans / jars / beans / sauces
  { match: ["black beans"], per: "can", kcal: 350 },
  { match: ["kidney bean", "white bean", "pinto"], per: "can", kcal: 400 },
  { match: ["crushed tomato", "diced tomato", "tomato sauce", "tomato paste"], per: "can", kcal: 100 },
  { match: ["marinara"], per: "jar", kcal: 400 },
  { match: ["salsa"], per: "jar", kcal: 120 },
  { match: ["pesto"], per: "jar", kcal: 900 },
  { match: ["bbq sauce"], per: "bottle", kcal: 800 },
  { match: ["teriyaki", "stir-fry sauce", "pad thai", "yakisoba", "tikka masala", "simmer sauce"], per: "bottle", kcal: 500 },
  { match: ["ranch"], per: "bottle", kcal: 2000 },
  { match: ["cream of chicken"], per: "can", kcal: 260 },
  { match: ["soy sauce"], per: "tbsp", kcal: 10 },
  { match: ["hoisin"], per: "tbsp", kcal: 35 },
  { match: ["fish sauce"], per: "tbsp", kcal: 10 },
  { match: ["vinegar"], per: "tbsp", kcal: 5 },
  { match: ["syrup"], per: "bottle", kcal: 1800 },
  { match: ["honey"], per: "tbsp", kcal: 65 },
  { match: ["balsamic glaze"], per: "bottle", kcal: 1200 },
  { match: ["capers"], per: "jar", kcal: 30 },
  { match: ["pickles", "jalapenos"], per: "jar", kcal: 50 },
  { match: ["water chestnut"], per: "can", kcal: 120 },
  { match: ["hummus"], per: "cup", kcal: 400 },

  // Fats & oils
  { match: ["olive oil", "sesame oil", "vegetable oil"], per: "tbsp", kcal: 120 },

  // Seasonings (mostly negligible)
  { match: ["salt", "pepper", "garlic powder", "paprika", "cumin", "oregano", "italian seasoning", "chili powder", "cajun", "fajita seasoning", "taco seasoning"], per: "packet", kcal: 30 },
  { match: ["brown sugar", "sugar"], per: "cup", kcal: 770 },
  { match: ["flour"], per: "cup", kcal: 455 },
  { match: ["cornstarch"], per: "tbsp", kcal: 30 },
  { match: ["cocoa powder"], per: "tbsp", kcal: 12 },

  // Nuts, herbs, misc
  { match: ["peanuts"], per: "cup", kcal: 830 },
  { match: ["sesame seeds"], per: "tbsp", kcal: 50 },
  { match: ["bean sprouts"], per: "cup", kcal: 30 },
  { match: ["parsley", "basil", "cilantro", "dill", "rosemary", "thyme"], per: "bunch", kcal: 10 },
  { match: ["ginger"], per: "each", kcal: 5 }, // per piece/knob
  { match: ["garlic"], per: "clove", kcal: 5 },

  // Broth (mostly water)
  { match: ["broth"], per: "cup", kcal: 15 },
  { match: ["bay leaves"], per: "bunch", kcal: 5 },

  // Condiments & misc
  { match: ["ketchup"], per: "tbsp", kcal: 20 },
  { match: ["mustard", "dijon"], per: "tbsp", kcal: 10 },
  { match: ["worcestershire"], per: "tbsp", kcal: 15 },
  { match: ["hot sauce", "sriracha"], per: "tbsp", kcal: 5 },
  { match: ["enchilada sauce"], per: "can", kcal: 200 },
  { match: ["orange juice"], per: "cup", kcal: 110 },
  { match: ["vanilla"], per: "tsp", kcal: 12 },
  { match: ["whipped cream"], per: "cup", kcal: 400 },
  { match: ["berries"], per: "cup", kcal: 60 },
  { match: ["mixed greens"], per: "cup", kcal: 15 },
  { match: ["naan"], per: "each", kcal: 260 },
  { match: ["taco shell"], per: "each", kcal: 60 },
];

// Parse a quantity string into { count, unit } — unit normalized to match CAL_DB
function parseQtyAmount(qtyStr) {
  if (!qtyStr || typeof qtyStr !== "string") return { count: 1, unit: "each" };
  const q = qtyStr.toLowerCase().trim();

  // Parse leading number (fraction, mixed, decimal)
  function parseNum(str) {
    str = str.trim();
    const mixed = str.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    if (mixed) return parseInt(mixed[1]) + parseInt(mixed[2]) / parseInt(mixed[3]);
    const frac = str.match(/^(\d+)\/(\d+)$/);
    if (frac) return parseInt(frac[1]) / parseInt(frac[2]);
    const n = parseFloat(str);
    return isNaN(n) ? null : n;
  }
  const m = q.match(/^([\d./\s]+?)(\s|$)(.*)/);
  if (!m) return { count: 1, unit: "each" };
  const count = parseNum(m[1].trim()) ?? 1;
  const rest = (m[3] || "").trim();

  // Map rest string to a unit
  if (!rest) return { count, unit: "each" };
  if (/^lb/i.test(rest)) return { count, unit: "lb" };
  if (/^oz/i.test(rest)) return { count: count / 16, unit: "lb" }; // convert oz to lb
  if (/^cup/i.test(rest)) return { count, unit: "cup" };
  if (/^tbsp/i.test(rest)) return { count, unit: "tbsp" };
  if (/^tsp/i.test(rest)) return { count, unit: "tsp" };
  if (/^can/i.test(rest)) return { count, unit: "can" };
  if (/^jar/i.test(rest)) return { count, unit: "jar" };
  if (/^bottle/i.test(rest)) return { count, unit: "bottle" };
  if (/^bag/i.test(rest)) return { count, unit: "bag" };
  if (/^box/i.test(rest)) return { count, unit: "box" };
  if (/^packet/i.test(rest)) return { count, unit: "packet" };
  if (/^pouch/i.test(rest)) return { count, unit: "each" };
  if (/^slice/i.test(rest)) return { count, unit: "slice" };
  if (/^clove/i.test(rest)) return { count, unit: "clove" };
  if (/^head/i.test(rest)) return { count, unit: "head" };
  if (/^stalk/i.test(rest)) return { count, unit: "stalk" };
  if (/^pint/i.test(rest)) return { count, unit: "pint" };
  if (/^loaf|loaves/i.test(rest)) return { count, unit: "loaf" };
  if (/^stick/i.test(rest)) return { count: count * 8, unit: "tbsp" }; // 1 stick butter = 8 tbsp
  if (/^bunch/i.test(rest)) return { count, unit: "bunch" };
  if (/^pack/i.test(rest)) return { count, unit: "bag" }; // treat as bag
  if (/^large|small|medium/i.test(rest)) return { count, unit: "each" };
  if (/^pinch/i.test(rest)) return { count: 0.05, unit: "tsp" };
  return { count, unit: "each" };
}

// Estimate kcal for one ingredient given its qty string
function ingredientKcal(item, qtyStr) {
  if (!item || !qtyStr) return 0;
  const itemLower = item.toLowerCase();

  // Find matching CAL_DB entry
  let entry = null;
  for (const e of CAL_DB) {
    if (e.match.some(m => itemLower.includes(m))) { entry = e; break; }
  }
  if (!entry) return 0; // unknown — skip

  const { count, unit } = parseQtyAmount(qtyStr);

  // If units match, simple multiplication
  if (unit === entry.per) return Math.round(count * entry.kcal);

  // Some unit conversions we can handle
  if (entry.per === "tbsp" && unit === "tsp") return Math.round(count / 3 * entry.kcal);
  if (entry.per === "tbsp" && unit === "cup") return Math.round(count * 16 * entry.kcal);
  if (entry.per === "cup" && unit === "tbsp") return Math.round(count / 16 * entry.kcal);
  if (entry.per === "cup" && unit === "tsp") return Math.round(count / 48 * entry.kcal);

  // Fallback: count * entry kcal (rough)
  return Math.round(count * entry.kcal);
}

// For certain "countable" meals (burritos, burgers, tacos, stuffed things), compute how many 
// individual items are produced at a given scaling factor. Returns { count, label } or null.
function mealYield(meal, factor) {
  const name = meal.name.toLowerCase();
  const findIng = (keywords) => meal.ingredients.find(ing => {
    const it = ing.item.toLowerCase();
    return keywords.some(k => it.includes(k));
  });
  const parseCount = (qty) => {
    const m = qty.match(/^([\d.]+)/);
    return m ? parseFloat(m[1]) : 0;
  };

  if ((name.includes("burrito") && !name.includes("bowl")) || name.includes("wrap")) {
    const tort = findIng(["tortilla"]);
    if (tort) return { count: Math.ceil(parseCount(tort.qty) * factor), label: name.includes("wrap") ? "wraps" : "burritos" };
  }
  if (name.includes("quesadilla")) {
    const tort = findIng(["tortilla"]);
    if (tort) return { count: Math.floor(parseCount(tort.qty) * factor / 2), label: "quesadillas" };
  }
  if (name.includes("taco") && !name.includes("bowl") && !name.includes("skillet") && !name.includes("pasta")) {
    const shells = findIng(["taco shell", "corn tortilla"]);
    if (shells) return { count: Math.ceil(parseCount(shells.qty) * factor), label: "tacos" };
    const tort = findIng(["tortilla"]);
    if (tort) return { count: Math.ceil(parseCount(tort.qty) * factor), label: "tacos" };
  }
  if (name.includes("burger") || name.includes("sloppy joe")) {
    const buns = findIng(["bun"]);
    if (buns) return { count: Math.ceil(parseCount(buns.qty) * factor), label: name.includes("sloppy") ? "sloppy joes" : "burgers" };
  }
  if (name.includes("slider")) {
    const sliderBuns = findIng(["slider"]);
    if (sliderBuns) return { count: Math.ceil(parseCount(sliderBuns.qty) * factor), label: "sliders" };
  }
  if (name.includes("stuffed pepper")) {
    const peppers = meal.ingredients.find(ing => ing.item.toLowerCase().includes("bell pepper") && /large/i.test(ing.qty));
    if (peppers) return { count: Math.ceil(parseCount(peppers.qty) * factor), label: "stuffed peppers" };
  }
  if (name.includes("zucchini boat")) {
    const z = findIng(["zucchini"]);
    if (z) return { count: Math.ceil(parseCount(z.qty) * factor) * 2, label: "boats" };
  }
  if (name.includes("drumstick")) {
    const d = findIng(["drumstick"]);
    if (d) {
      const lbs = parseCount(d.qty) * factor;
      return { count: Math.round(lbs * 2), label: "drumsticks" };
    }
  }
  return null;
}

// Estimate number of "normal" 6oz servings this meal produces at a given scale
// Eggs = ~2 per serving (so 12 eggs = 6 servings)
function mealServings(meal, factor) {
  const base = getProteinBase(meal.protein);
  if (base.unit === "egg") {
    return Math.max(1, Math.round((base.amount * factor) / 2));
  }
  // Meat: 1 lb = 16 oz, 6 oz per serving = ~2.67 servings per lb
  return Math.max(1, Math.round((base.amount * factor * 16) / 6));
}

// Total calories for a meal given scaling factor
function mealKcal(meal, factor) {
  let total = 0;
  meal.ingredients.forEach(ing => {
    const scaled = scaleQty(ing.qty, factor, ing.item);
    total += ingredientKcal(ing.item, scaled);
  });
  return total;
}

// Approximate Big Y prices in USD per standard unit. Used for ~ cost estimates only.
const PRICE_DB = [
  // Proteins per lb (Big Y typical)
  { match: ["chicken breast", "chicken tender", "chicken cutlet"], per: "lb", price: 4.50 },
  { match: ["chicken thigh", "chicken drumstick"], per: "lb", price: 3.00 },
  { match: ["ground chicken"], per: "lb", price: 5.00 },
  { match: ["ground turkey"], per: "lb", price: 5.50 },
  { match: ["ground beef"], per: "lb", price: 6.50 },
  { match: ["steak", "sirloin", "flank", "skirt"], per: "lb", price: 11.00 },
  { match: ["ribeye"], per: "lb", price: 16.00 },
  { match: ["bacon"], per: "slice", price: 0.30 },
  // Dairy
  { match: ["eggs"], per: "each", price: 0.40 },
  { match: ["butter"], per: "tbsp", price: 0.10 },
  { match: ["heavy cream"], per: "cup", price: 2.50 },
  { match: ["sour cream"], per: "cup", price: 1.50 },
  { match: ["greek yogurt"], per: "cup", price: 1.50 },
  { match: ["milk"], per: "cup", price: 0.30 },
  { match: ["shredded cheese", "shredded cheddar", "shredded mexican", "shredded mozzarella", "mozzarella", "cheese slice", "fresh mozzarella"], per: "cup", price: 2.50 },
  { match: ["parmesan"], per: "cup", price: 4.00 },
  { match: ["feta"], per: "cup", price: 3.00 },
  { match: ["ricotta"], per: "cup", price: 2.00 },
  // Grains/carbs (bulk priced)
  { match: ["white rice", "basmati rice"], per: "cup", price: 0.30 },
  { match: ["pouch", "microwave"], per: "each", price: 2.50 },
  { match: ["penne", "spaghetti", "rotini", "fettuccine", "ziti", "macaroni", "bowtie", "pappardelle", "lasagna", "orzo", "egg noodle", "lo mein", "chow mein", "yakisoba", "angel hair", "rice noodle"], per: "box", price: 2.00 },
  { match: ["large tortilla"], per: "each", price: 0.30 },
  { match: ["tortilla"], per: "each", price: 0.20 },
  { match: ["buns", "slider"], per: "each", price: 0.40 },
  { match: ["english muffin"], per: "each", price: 0.50 },
  { match: ["pita"], per: "each", price: 0.50 },
  { match: ["sourdough", "crusty bread"], per: "loaf", price: 4.00 },
  { match: ["waffle"], per: "each", price: 0.40 },
  { match: ["pancake mix"], per: "box", price: 3.50 },
  { match: ["biscuit"], per: "each", price: 0.40 },
  { match: ["cornbread"], per: "box", price: 1.50 },
  { match: ["polenta"], per: "lb", price: 3.00 },
  { match: ["breadcrumb"], per: "cup", price: 1.00 },
  { match: ["tortilla chips"], per: "bag", price: 4.50 },
  // Potatoes
  { match: ["baby potato", "yukon potato", "russet potato"], per: "each", price: 0.40 },
  { match: ["potatoes"], per: "each", price: 0.50 },
  { match: ["sweet potato"], per: "each", price: 0.90 },
  { match: ["frozen fries"], per: "bag", price: 4.00 },
  // Veggies
  { match: ["broccoli"], per: "head", price: 2.50 },
  { match: ["bell pepper"], per: "each", price: 1.50 },
  { match: ["carrot"], per: "each", price: 0.30 },
  { match: ["spinach"], per: "cup", price: 0.80 },
  { match: ["green bean"], per: "cup", price: 1.00 },
  { match: ["zucchini"], per: "each", price: 1.00 },
  { match: ["mushroom"], per: "cup", price: 1.50 },
  { match: ["cabbage"], per: "head", price: 3.00 },
  { match: ["cherry tomato"], per: "pint", price: 4.00 },
  { match: ["tomato"], per: "each", price: 0.80 },
  { match: ["lettuce"], per: "head", price: 2.00 },
  { match: ["cucumber"], per: "each", price: 1.00 },
  { match: ["avocado"], per: "each", price: 1.50 },
  { match: ["corn"], per: "bag", price: 2.50 },
  { match: ["peas"], per: "cup", price: 1.00 },
  { match: ["celery"], per: "stalk", price: 0.30 },
  { match: ["pear"], per: "each", price: 1.00 },
  { match: ["lemon", "lime"], per: "each", price: 0.60 },
  // Frozen
  { match: ["frozen broccoli", "frozen stir-fry", "frozen veggie"], per: "bag", price: 3.00 },
  { match: ["frozen peas"], per: "cup", price: 1.00 },
  // Cans / jars / sauces
  { match: ["black beans", "kidney bean", "white bean", "pinto"], per: "can", price: 1.20 },
  { match: ["crushed tomato", "diced tomato", "tomato sauce", "tomato paste"], per: "can", price: 1.50 },
  { match: ["marinara"], per: "jar", price: 4.00 },
  { match: ["salsa"], per: "jar", price: 4.00 },
  { match: ["pesto"], per: "jar", price: 5.00 },
  { match: ["bbq sauce"], per: "bottle", price: 3.50 },
  { match: ["teriyaki", "stir-fry sauce", "pad thai", "yakisoba", "tikka masala", "simmer sauce", "chow mein"], per: "bottle", price: 4.00 },
  { match: ["ranch"], per: "bottle", price: 4.50 },
  { match: ["cream of chicken"], per: "can", price: 2.00 },
  { match: ["soy sauce"], per: "tbsp", price: 0.05 },
  { match: ["hoisin", "fish sauce"], per: "tbsp", price: 0.20 },
  { match: ["vinegar"], per: "tbsp", price: 0.05 },
  { match: ["syrup"], per: "bottle", price: 5.00 },
  { match: ["honey"], per: "tbsp", price: 0.20 },
  { match: ["balsamic glaze"], per: "bottle", price: 5.00 },
  { match: ["capers"], per: "jar", price: 3.50 },
  { match: ["pickles", "jalapenos"], per: "jar", price: 3.00 },
  { match: ["water chestnut"], per: "can", price: 2.00 },
  { match: ["hummus"], per: "cup", price: 4.00 },
  // Fats
  { match: ["olive oil", "sesame oil", "vegetable oil"], per: "tbsp", price: 0.10 },
  // Seasonings/staples (negligible per recipe)
  { match: ["salt", "pepper", "garlic powder", "paprika", "cumin", "oregano", "italian seasoning", "chili powder", "cajun", "fajita seasoning", "taco seasoning", "chili seasoning", "steak seasoning", "chicken seasoning", "shawarma seasoning", "chorizo seasoning"], per: "packet", price: 1.50 },
  { match: ["brown sugar", "sugar"], per: "cup", price: 0.40 },
  { match: ["flour"], per: "cup", price: 0.30 },
  { match: ["cornstarch"], per: "tbsp", price: 0.05 },
  { match: ["cocoa powder"], per: "tbsp", price: 0.10 },
  // Misc
  { match: ["peanuts"], per: "cup", price: 1.50 },
  { match: ["sesame seeds"], per: "tbsp", price: 0.10 },
  { match: ["bean sprouts"], per: "cup", price: 1.00 },
  { match: ["parsley", "basil", "cilantro", "dill", "rosemary", "thyme"], per: "bunch", price: 2.00 },
  { match: ["ginger"], per: "each", price: 0.60 },
  { match: ["garlic"], per: "clove", price: 0.10 },
  { match: ["broth"], per: "cup", price: 0.40 },
  { match: ["bay leaves"], per: "bunch", price: 1.00 },
  { match: ["ketchup", "mustard", "dijon", "worcestershire", "hot sauce", "sriracha"], per: "tbsp", price: 0.10 },
  { match: ["enchilada sauce"], per: "can", price: 3.00 },
  { match: ["orange juice"], per: "cup", price: 0.60 },
  { match: ["vanilla"], per: "tsp", price: 0.20 },
  { match: ["whipped cream"], per: "cup", price: 1.50 },
  { match: ["berries"], per: "cup", price: 4.00 },
  { match: ["mixed greens"], per: "cup", price: 0.80 },
  { match: ["naan"], per: "each", price: 1.00 },
  { match: ["taco shell"], per: "each", price: 0.30 },
];

function ingredientCost(item, qtyStr) {
  if (!item || !qtyStr) return 0;
  const itemLower = item.toLowerCase();
  // Skip optional alts (saves user money since they use the packet)
  let entry = null;
  for (const e of PRICE_DB) {
    if (e.match.some(m => itemLower.includes(m))) { entry = e; break; }
  }
  if (!entry) return 0;
  const { count, unit } = parseQtyAmount(qtyStr);
  if (unit === entry.per) return count * entry.price;
  if (entry.per === "tbsp" && unit === "tsp") return count / 3 * entry.price;
  if (entry.per === "tbsp" && unit === "cup") return count * 16 * entry.price;
  if (entry.per === "cup" && unit === "tbsp") return count / 16 * entry.price;
  if (entry.per === "cup" && unit === "tsp") return count / 48 * entry.price;
  return count * entry.price;
}

function mealCost(meal, factor) {
  let total = 0;
  meal.ingredients.forEach(ing => {
    if (ing.optional) return; // skip optional alternatives in cost
    const scaled = scaleQty(ing.qty, factor, ing.item);
    total += ingredientCost(ing.item, scaled);
  });
  return total;
}

// Scale an ingredient qty string by a factor. Handles fractions, ranges, and text like "small bunch".
// Try to extract a cook-time duration from a step string. Returns seconds or null.
// Picks the LONGEST time mentioned (e.g. "cook 8 min" -> 480). If the step says something
// like "2 min per side" we take 2 min. Ignores ranges by taking the upper number.
function extractTimerSeconds(step) {
  if (!step) return null;
  const lower = step.toLowerCase();
  // Skip "rest X min" and "marinate X min" - those aren't active cooking but are still timer-worthy
  // actually those ARE timer-worthy, keep them
  const matches = [...lower.matchAll(/(\d+)(?:\s*-\s*(\d+))?\s*(min|minute|minutes|sec|second|seconds|hr|hour|hours)/g)];
  if (matches.length === 0) return null;
  let best = 0;
  for (const m of matches) {
    const upper = m[2] ? parseInt(m[2]) : parseInt(m[1]);
    let secs = upper;
    if (/min/.test(m[3])) secs = upper * 60;
    else if (/hr|hour/.test(m[3])) secs = upper * 3600;
    if (secs > best) best = secs;
  }
  return best > 0 ? best : null;
}

// Format a volume (in tsp) as an accurate, kitchen-friendly measure. Never rounds to zero.
// Returns { count, unit }. 3 tsp = 1 tbsp, 16 tbsp = 1 cup.
function volumeParts(totalTsp) {
  const CLEAN = [0.25, 1/3, 0.5, 2/3, 0.75];
  const cups = totalTsp / 48;
  if (cups >= 1) return { count: Math.round(cups * 4) / 4, unit: "cup" };
  for (const c of CLEAN) if (Math.abs(cups - c) < 0.02) return { count: c, unit: "cup" };
  if (totalTsp >= 3) return { count: Math.round(totalTsp / 3 * 2) / 2, unit: "tbsp" };
  return { count: Math.max(0.25, Math.round(totalTsp * 4) / 4), unit: "tsp" };
}
function fmtFrac(n) {
  const whole = Math.floor(n + 0.001);
  const rem = n - whole;
  const F = [[0.25,"1/4"],[1/3,"1/3"],[0.5,"1/2"],[2/3,"2/3"],[0.75,"3/4"]];
  let fr = "";
  for (const [v, t] of F) if (Math.abs(rem - v) < 0.04) fr = t;
  if (!fr && rem >= 0.04) return String(Math.round(n * 10) / 10);
  return whole > 0 ? (fr ? `${whole} ${fr}` : String(whole)) : fr || "0";
}

function scaleQty(qty, factor, itemName) {
  if (factor === 1) return qty;
  if (!qty || typeof qty !== "string") return qty;

  // Don't scale "to taste", "small bunch", etc.
  if (/^(to taste|small bunch|pinch|small|large)/i.test(qty.trim())) return qty;

  // Seasonings scale at ~75% of linear (flavor intensifies at volume - see cooking science).
  // Applies to spices/herbs/salt measured in tsp/tbsp, NOT functional ingredients
  // like flour, sugar, oil, cornstarch, baking soda which scale linearly.
  const SEASONING_WORDS = /salt|pepper|cumin|paprika|chili powder|chili|oregano|basil|thyme|italian seasoning|taco seasoning|cajun|garlic powder|onion powder|cinnamon|nutmeg|cayenne|curry|turmeric|coriander|ginger|seasoning|spice|red pepper flake|bay leaf|bay leaves|dill|parsley|cilantro|rosemary|sage|chili flake/i;
  const FUNCTIONAL_WORDS = /flour|sugar|oil|butter|cornstarch|baking|yeast|breadcrumb|panko|rice|pasta|broth|stock|milk|cream|water|cheese|sauce/i;
  const isSeasoning = itemName && SEASONING_WORDS.test(itemName) && !FUNCTIONAL_WORDS.test(itemName)
                   && /\b(tsp|tbsp|teaspoon|tablespoon)\b/i.test(qty);
  // Effective factor: seasonings use 75% of the "extra" above 1x
  const effFactor = isSeasoning ? (1 + (factor - 1) * 0.75) : factor;

  // Handle fractions like "1/2", "1 1/2"
  function parseNum(str) {
    str = str.trim();
    const mixed = str.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    if (mixed) return parseInt(mixed[1]) + parseInt(mixed[2]) / parseInt(mixed[3]);
    const frac = str.match(/^(\d+)\/(\d+)$/);
    if (frac) return parseInt(frac[1]) / parseInt(frac[2]);
    const n = parseFloat(str);
    return isNaN(n) ? null : n;
  }

  function formatNum(n) {
    if (n >= 1 && Math.abs(n - Math.round(n)) < 0.05) return String(Math.round(n));
    // common fractions
    const fracs = [[0.25,"1/4"],[0.33,"1/3"],[0.5,"1/2"],[0.67,"2/3"],[0.75,"3/4"]];
    const whole = Math.floor(n);
    const rem = n - whole;
    for (const [val, str] of fracs) {
      if (Math.abs(rem - val) < 0.06) return whole > 0 ? `${whole} ${str}` : str;
    }
    // round to 1 decimal
    return (Math.round(n * 10) / 10).toString().replace(/\.0$/, "");
  }

  // Round a number to nearest half (for cups) - smoother than fractions
  function roundHalf(n) {
    return Math.round(n * 2) / 2;
  }

  // Match leading number (possibly with fraction) at start
  const m = qty.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.?\d+)(\s|$)(.*)/);
  if (!m) return qty;
  const numPart = m[1].trim();
  const rest = (m[3] || "").trim();
  const parsed = parseNum(numPart);
  if (parsed === null) return qty;

  const scaled = parsed * effFactor;

  // "Capacity" units - one container is usually plenty for multiple meals.
  // Only scale up when factor demands a full additional container (>= 1.75x).
  const capacityUnits = /^(jar|jars|bottle|bottles|packet|packets|bag|bags|box|boxes|loaf|loaves|stick|sticks|head|heads|pack|packs)/i;
  if (capacityUnits.test(rest) && parsed === 1) {
    if (factor < 1.75) return `1 ${rest}`; // don't scale up
    const containerCount = Math.ceil(factor / 1);
    return `${containerCount} ${rest}`;
  }

  // Round up to whole number for count-like quantities (you can't buy half a potato)
  const wholeItemUnits = /^(clove|cloves|stalk|stalks|pint|pints|can|cans|slice|slices|sprig|sprigs|bunch|bunches|large|medium|small)/i;
  if (!rest || wholeItemUnits.test(rest)) {
    return rest ? `${Math.ceil(scaled)} ${rest}` : String(Math.ceil(scaled));
  }

  // Cups, tbsp, tsp - round cups to nearest 1/2 for readability (not exotic fractions like 2 2/3)
  if (/^cups?\b/i.test(rest)) {
    const noun = rest.replace(/^cups?\b\s*/i, "");
    const tail = noun ? " " + noun : "";
    const v = volumeParts(scaled * 48);
    return `${fmtFrac(v.count)} ${v.unit === "cup" && v.count > 1 ? "cups" : v.unit}${tail}`;
  }

  // tsp / tbsp: round to kitchen-friendly measures (1/4 tsp, 1/2 tbsp), switch units when it reads better
  const vm = rest.match(/^(tsp|tbsp|teaspoons?|tablespoons?)\b\s*(.*)$/i);
  if (vm && !/\(/.test(rest)) {
    const isTbsp = /^tb/i.test(vm[1]);
    const v = volumeParts(scaled * (isTbsp ? 3 : 1));
    const tail = vm[2] ? " " + vm[2] : "";
    return `${fmtFrac(v.count)} ${v.unit === "cup" && v.count > 1 ? "cups" : v.unit}${tail}`;
  }

  // Also scale any number inside parens, e.g. "6 breasts (3 lbs)" -> "8 breasts (4 lbs)"
  let restOut = rest;
  restOut = restOut.replace(/\((\d+(?:\.\d+)?(?:\s+\d+\/\d+)?|\d+\/\d+)\s*([a-zA-Z]*)\)/g, (full, numStr, unit) => {
    const inner = parseNum(numStr);
    if (inner === null) return full;
    const innerScaled = inner * effFactor;
    return `(${formatNum(innerScaled)}${unit ? " " + unit : ""})`;
  });

  const formatted = formatNum(scaled);
  return `${formatted} ${restOut}`;
}

// ============ STEP AMOUNTS ============
// Makes recipe steps show accurate, scaled amounts:
//  1) amounts written in a step ("1 tbsp sesame oil") scale with servings like the ingredient list
//     (per-item amounts like "1/2 cup filling in each tortilla" are left alone)
//  2) a measured ingredient named without an amount gets one: "Pour soy sauce (1/4 cup)".
//     Split ingredients get the right share ("the rest", "half", or what's left after other steps).
const STEP_QTY_RE = /(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.\d+|\d+)(?!\s*-\s*\d)\s*(tsp|tbsp|teaspoons?|tablespoons?|cups?|oz|lbs?)\b/gi;
const VOL_TSP = { tsp: 1, teaspoon: 1, teaspoons: 1, tbsp: 3, tablespoon: 3, tablespoons: 3, cup: 48, cups: 48 };
const MEASURED_QTY_RE = /^\s*(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.\d+|\d+)\s*(tsp|tbsp|cups?|oz|cans?|jars?|bottles?|packets?|boxes?|bags?)\b/i;
function numOf(str) {
  str = str.trim();
  let m = str.match(/^(\d+)\s+(\d+)\/(\d+)$/); if (m) return +m[1] + m[2] / m[3];
  m = str.match(/^(\d+)\/(\d+)$/); if (m) return m[1] / m[2];
  const n = parseFloat(str); return isNaN(n) ? null : n;
}
// Amount in a comparable base: volume in tsp, weight in oz, containers by count
function baseAmount(n, unit) {
  const u = unit.toLowerCase();
  if (VOL_TSP[u] !== undefined) return { v: n * VOL_TSP[u], dim: "vol" };
  if (/^oz$/.test(u)) return { v: n, dim: "oz" };
  if (/^lbs?$/.test(u)) return { v: n * 16, dim: "oz" };
  return { v: n, dim: u.replace(/e?s$/, "") };
}
function baseToQty(b) {
  if (b.dim === "vol") { const v = volumeParts(b.v); return `${fmtFrac(v.count)} ${v.unit === "cup" && v.count > 1 ? "cups" : v.unit}`; }
  if (b.dim === "oz") return `${fmtFrac(Math.round(b.v * 4) / 4)} oz`;
  const n = Math.round(b.v * 4) / 4; return `${fmtFrac(n)} ${b.dim}${n > 1 ? "s" : ""}`;
}
function stepHeadOf(item) {
  const w = item.toLowerCase().replace(/\(.*?\)/g, "").trim().split(/[\s,]+/).filter(Boolean);
  return w[w.length - 1].replace(/ies$/, "y").replace(/(?<!s)s$/, "");
}
function escRe(x) { return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function buildStepAmounts(meal, factor) {
  const steps = meal.steps || [];
  const ings = meal.ingredients.filter(i => !i.optional);
  // Matchers: full phrase, last two words, head noun (only if no other ingredient shares it)
  const heads = ings.map(i => stepHeadOf(i.item));
  const cheeses = ings.filter(i => /cheddar|mozzarella|mexican blend|shredded/i.test(i.item));
  const cands = [];
  ings.forEach((ing, idx) => {
    if (!MEASURED_QTY_RE.test(ing.qty)) return;
    const clean = ing.item.toLowerCase().replace(/\(.*?\)/g, "").trim();
    const words = clean.split(/\s+/);
    const pats = new Set([clean]);
    if (words.length > 2) pats.add(words.slice(-2).join(" "));
    const h = heads[idx];
    // Head noun alone is ambiguous for these ("the sauce" is often a mixed sauce; "cheese" could be cream cheese)
    if (h.length > 2 && heads.filter(x => x === h).length === 1 && !["sauce","cheese","juice","mix","blend"].includes(h)) pats.add(h);
    if (cheeses.length === 1 && cheeses[0] === ing) pats.add("cheese");
    if (/peas and carrots/.test(clean)) { pats.add("peas/carrots"); pats.add("peas & carrots"); pats.add("peas"); }
    pats.forEach(pt => cands.push({ idx, re: new RegExp("\\b" + escRe(pt).replace(/ /g, "[\\s-]+") + "(?:e?s)?\\b", "gi"), len: pt.length }));
  });
  cands.sort((a, b) => b.len - a.len);

  // Pass 1: per step, explicit amounts + every ingredient mention
  const perStep = steps.map(text => {
    // Assembly steps ("Assemble:", "each tortilla", "per burrito") give per-item amounts — never scale or total them
    const stepPerItem = /^\s*assemble\b|\blay (?:a |the |each )?tortilla|\b(?:fill|top|spread|stuff|divide)\b[^.]*\b(?:each|every)\b/i.test(text);
    const qtys = [];
    let m; STEP_QTY_RE.lastIndex = 0;
    while ((m = STEP_QTY_RE.exec(text))) {
      const after = text.slice(m.index + m[0].length, m.index + m[0].length + 45);
      const clause = after.split(/[.;]/)[0];
      // "(18 cups)" after a muffin tin is a count of cups, not a volume
      const pan = /^\s*\)/.test(after) && /\(\s*$/.test(text.slice(0, m.index));
      const perItem = pan || stepPerItem || /\b(each|per|every)\b(?!\s+(side|batch|minute|min)\b)|^\s*(of\s+)?(the\s+)?filling/i.test(clause);
      qtys.push({ start: m.index, end: m.index + m[0].length, n: numOf(m[1]), unit: m[2], item: (clause.match(/^\s*(?:of\s+)?([a-z][a-z-]*(?:\s+[a-z][a-z-]*){0,2})/i) || [, ""])[1], perItem });
    }
    const repeat = /\brepeat\b/i.test(text);
    const taken = [];
    const mentions = []; // {idx, st, en, kind, q}
    cands.forEach(c => {
      c.re.lastIndex = 0; let mm;
      while ((mm = c.re.exec(text))) {
        const st = mm.index, en = st + mm[0].length;
        if (taken.some(t => st < t[1] && en > t[0])) continue;
        taken.push([st, en]);
        const before = text.slice(0, st);
        const q = qtys.find(q => q.end <= st && /^\s*(?:of\s+)?(?:(?!(?:and|with|or|plus|into|in|over)\b)[\w-]+\s+){0,3}$/i.test(text.slice(q.end, st)));
        let kind = "plain";
        if (q) kind = q.perItem ? "peritem" : repeat ? "layer" : "explicit";
        else if (/\b(the\s+)?other\s+half\s+(of\s+)?(the\s+)?$/i.test(before)) kind = "rest";
        else if (/\bhalf\s+(of\s+)?(the\s+)?([\w-]+\s+)?$/i.test(before)) kind = repeat ? "layer" : "half";
        else if (/\b(remaining|rest of(\s+the)?|the rest|leftover)\s+([\w-]+\s+)?$/i.test(before)) kind = "rest";
        else if (stepPerItem) kind = "peritem"; // a plain mention in an assembly step is a per-item amount
        mentions.push({ idx: c.idx, st, en, kind, q });
      }
    });
    mentions.sort((x, y) => x.st - y.st);
    return { text, qtys, mentions };
  });

  // Pass 2: decide the amount shown at each mention
  const inserts = steps.map(() => new Map()); // step -> Map(mention -> qty text)
  ings.forEach((ing, idx) => {
    const mt = MEASURED_QTY_RE.exec(ing.qty); if (!mt) return;
    if (/^bottles?$/i.test(mt[2])) return;
    const total = baseAmount(numOf(mt[1]), mt[2]);
    const list = [];
    perStep.forEach((p, si) => p.mentions.filter(x => x.idx === idx).forEach(x => list.push({ si, x })));
    if (!list.length) return;
    if (list.some(({ x }) => x.kind === "layer" || x.kind === "peritem")) return; // per layer/item: totals stay in the ingredient list
    let used = 0, compatible = true;
    list.forEach(({ x }) => {
      if (x.kind === "explicit") { const b = baseAmount(x.q.n, x.q.unit); if (b.dim === total.dim) used += b.v; else compatible = false; }
      if (x.kind === "half") used += total.v / 2;
    });
    const hasSplit = list.some(({ x }) => x.kind !== "plain");
    const hasRest = list.some(({ x }) => x.kind === "rest");
    const remainder = total.v - used;
    const part = base => scaleQty(baseToQty({ v: base, dim: total.dim }), factor, ing.item);
    let plainDone = false;
    list.forEach(({ si, x }) => {
      if (x.kind === "half") inserts[si].set(x, part(total.v / 2));
      else if (x.kind === "rest") { if (compatible && remainder > total.v * 0.05) inserts[si].set(x, part(remainder)); }
      else if (x.kind === "plain" && !plainDone) {
        plainDone = true;
        if (!hasSplit) inserts[si].set(x, scaleQty(ing.qty, factor, ing.item).replace(/\s*\(.*?\)\s*/g, " ").trim());
        else if (compatible && !hasRest && remainder > total.v * 0.05) inserts[si].set(x, part(remainder));
      }
    });
  });

  // Pass 3: display segments {t, b} (b = bold amount) and the per-step amount list
  return perStep.map((p, si) => {
    const marks = [];
    p.qtys.forEach(q => {
      const raw = p.text.slice(q.start, q.end);
      const out = (q.perItem || factor === 1) ? raw : scaleQty(`${raw.match(/^[\d\s\/.]+/)[0].trim()} ${q.unit}`, factor, q.item || "");
      marks.push({ at: q.start, end: q.end, t: out, q });
    });
    inserts[si].forEach((qty, mn) => marks.push({ at: mn.en, end: mn.en, t: ` (${qty})`, ins: true }));
    marks.sort((a, b) => a.at - b.at || (a.ins ? 1 : -1));
    const segs = []; let pos = 0;
    marks.forEach(mk => {
      if (mk.at < pos) return;
      if (mk.at > pos) segs.push({ t: p.text.slice(pos, mk.at) });
      segs.push({ t: mk.t, b: true });
      pos = mk.end;
    });
    if (pos < p.text.length) segs.push({ t: p.text.slice(pos) });
    const amounts = [];
    p.mentions.forEach(mn => {
      const ing = ings[mn.idx];
      let qty = inserts[si].get(mn);
      if (!qty && mn.q && mn.kind !== "peritem") qty = (marks.find(mk => mk.q === mn.q) || {}).t;
      if (qty) amounts.push({ item: ing.item, qty: qty.trim(), layer: mn.kind === "layer" });
    });
    return { segs, text: segs.map(x => x.t).join(""), amounts };
  });
}

// ============ MAIN COMPONENT ============
export default function MealPlanner() {
  const [step, setStep] = useState(1);
  const [week, setWeek] = useState([]);
  const [selected, setSelected] = useState([]);
  const [locked, setLocked] = useState(false);
  const [pantry, setPantry] = useState([]);
  const [checkedShop, setCheckedShop] = useState([]);
  const [portions, setPortions] = useState({});
  const [viewMode, setViewMode] = useState("shop");
  const [openRecipe, setOpenRecipe] = useState(null);
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState("");
  const [toast, setToast] = useState("");
  const [undoAction, setUndoAction] = useState(null);
  const undoRef = useRef(null);
  const [confirmNew, setConfirmNew] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);
  const [browseSearch, setBrowseSearch] = useState("");
  const [browseFilter, setBrowseFilter] = useState("all");
  const [browseDetail, setBrowseDetail] = useState(null);
  const [finderOpen, setFinderOpen] = useState(false);
  const [finderIngredients, setFinderIngredients] = useState([]);
  const [cameFromFinder, setCameFromFinder] = useState(false);
  const [babyMode, setBabyMode] = useState(true);
  const [defaultPortion, setDefaultPortion] = useState(6);
  const [customItems, setCustomItems] = useState([]);
  const [showCustomAdd, setShowCustomAdd] = useState(false);
  const [customInput, setCustomInput] = useState("");
  const [haveAllForMeals, setHaveAllForMeals] = useState([]);
  const [shopGroupBy, setShopGroupBy] = useState("aisle"); // "aisle" or "meal"
  const [cookIngredientsChecked, setCookIngredientsChecked] = useState({});
  const [avoidOpen, setAvoidOpen] = useState(false);
  const [planOpen, setPlanOpen] = useState(false);
  const [hideChecked, setHideChecked] = useState(false);
  const [skipStaples, setSkipStaples] = useState(false);
  const [excludeFoods, setExcludeFoods] = useState([]); // foods that filter OUT whole meals
  const [mealFilters, setMealFilters] = useState({ on: true, picks: [] }); // Step 1 filters for shuffle/swap/plan
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [pendingShare, setPendingShare] = useState(null);
  const [keepAwake, setKeepAwake] = useState(true); // screen stays on while the app is open (saved per phone)
  const wakeLockRef = useRef(null); // week shared by link, waiting for "Load week?"
  const [omitFoods, setOmitFoods] = useState([]); // foods to just leave out (meal still shows) // {mealId: [ingredientItem,...]}
  const [cookMealId, setCookMealId] = useState(null);
  const [cookStep, setCookStep] = useState(0);
  const [cookTimers, setCookTimers] = useState([]); // array of { id, label, seconds, startedAt }
  const [cookTimerTick, setCookTimerTick] = useState(0);

  const R = useRef({ step: 1, week: [], selected: [], locked: false, pantry: [], checkedShop: [], portions: {} });
  const loaded = useRef(false);

  // Tick the cook timer every second when any timer is active
  useEffect(() => {
    if (cookTimers.length === 0) return;
    const id = setInterval(() => setCookTimerTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, [cookTimers.length]);

  // Beep when ANY timer reaches zero (only once per timer)
  const beepedTimersRef = useRef(new Set());
  useEffect(() => {
    if (cookTimers.length === 0) return;
    cookTimers.forEach(t => {
      const elapsed = Math.floor((Date.now() - t.startedAt) / 1000);
      const remaining = t.seconds - elapsed;
      if (remaining <= 0 && !beepedTimersRef.current.has(t.id)) {
        beepedTimersRef.current.add(t.id);
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = 880;
          gain.gain.setValueAtTime(0.3, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 0.5);
          if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        } catch (e) {}
      }
    });
  }, [cookTimerTick, cookTimers]);

  // ESC key closes the topmost overlay
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (cookMealId !== null) { closeCookMode(); return; }
      if (browseDetail !== null) { setBrowseDetailAndPersist(null); return; }
      if (browseOpen) { setBrowseOpenAndPersist(false); setBrowseSearch(""); setCameFromFinder(false); return; }
      if (finderOpen) { setFinderOpen(false); return; }
      if (showImport) { setShowImport(false); setImportText(""); return; }
      if (planOpen) { setPlanOpen(false); return; }
      if (avoidOpen) { setAvoidOpen(false); return; }
      if (menuOpen) { setMenuOpen(false); return; }
      if (confirmNew) { setConfirmNew(false); return; }
      if (confirmReset) { setConfirmReset(false); return; }
      if (showCustomAdd) { setShowCustomAdd(false); setCustomInput(""); return; }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cookMealId, browseDetail, browseOpen, finderOpen, showImport, menuOpen, confirmNew, confirmReset, showCustomAdd, avoidOpen, planOpen]);

  // Migration: v6 and earlier stored portions in LBS; v7+ stores in SERVINGS.
  // Convert lbs -> servings (1 lb = ~2.67 servings at 6oz) for meats only.
  // Snap to available dropdown values to avoid odd numbers.
  function snapToOptions(n, options) {
    let best = options[0];
    let bestDiff = Math.abs(n - best);
    for (const o of options) {
      const d = Math.abs(n - o);
      if (d < bestDiff) { best = o; bestDiff = d; }
    }
    return best;
  }
  function migrateDefault(val, ver) {
    if (val === undefined || val === null) return 6;
    if (!ver || ver >= 7) return val; // unversioned or v7+ is already servings (old lbs era had a version < 7)
    // Old lbs options were only 1.5 to 5. So any value > 5 must already be servings.
    if (val > 5) return val;
    // Actual old lbs -> convert to servings
    return snapToOptions(val * 16 / 6, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  }
  function migratePortions(pmap, ver) {
    if (!pmap) return {};
    if (!ver || ver >= 7) return pmap;
    const out = {};
    Object.keys(pmap).forEach(k => {
      const v = pmap[k];
      // Old meat lbs range: 1.5-5. New servings range: 2-14. Old eggs range: 6-20.
      // Values > 5 are either new servings or egg counts - leave alone
      if (v <= 5) {
        out[k] = snapToOptions(v * 16 / 6, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
      } else {
        out[k] = v;
      }
    });
    return out;
  }

  // Load on mount
  useEffect(() => {
    let data = null;
    try {
      const ls = localStorage.getItem(STORAGE_KEY);
      if (ls) data = JSON.parse(ls);
    } catch (e) {}
    if (data && data.week && data.week.length) {
      R.current = { ...R.current, ...data };
      setStep(data.step || 1);
      setWeek(data.week || []);
      setSelected(data.selected || []);
      setLocked(!!data.locked);
      setPantry(data.pantry || []);
      setCheckedShop(data.checkedShop || []);
      setPortions(migratePortions(data.portions || {}, data._v));
      setBabyMode(data.babyMode !== undefined ? data.babyMode : true);
      R.current.babyMode = data.babyMode !== undefined ? data.babyMode : true;
      setDefaultPortion(migrateDefault(data.defaultPortion, data._v));
      R.current.defaultPortion = migrateDefault(data.defaultPortion, data._v);
      setCustomItems(data.customItems || []);
      R.current.customItems = data.customItems || [];
      setViewMode(data.viewMode || "shop");
      R.current.viewMode = data.viewMode || "shop";
      setOpenRecipe(data.openRecipe !== undefined ? data.openRecipe : null);
      R.current.openRecipe = data.openRecipe !== undefined ? data.openRecipe : null;
      setBrowseOpen(!!data.browseOpen);
      R.current.browseOpen = !!data.browseOpen;
      setBrowseDetail(data.browseDetail !== undefined ? data.browseDetail : null);
      R.current.browseDetail = data.browseDetail !== undefined ? data.browseDetail : null;
      setHaveAllForMeals(data.haveAllForMeals || []);
      R.current.haveAllForMeals = data.haveAllForMeals || [];
      setExcludeFoods(data.excludeFoods || []);
      R.current.excludeFoods = data.excludeFoods || [];
      setOmitFoods(data.omitFoods || []);
      R.current.omitFoods = data.omitFoods || [];
      setMealFilters(data.mealFilters || { on: true, picks: [] });
      setKeepAwake(data.keepAwake !== false);
      R.current.mealFilters = data.mealFilters || { on: true, picks: [] };
      loaded.current = true;
      return;
    }
    // Try window.storage async
    (async () => {
      try {
        if (window.storage) {
          const r = await window.storage.get(STORAGE_KEY);
          if (r && r.value) {
            const d = JSON.parse(r.value);
            if (d && d.week && d.week.length) {
              R.current = { ...R.current, ...d };
              setStep(d.step || 1);
              setWeek(d.week || []);
              setSelected(d.selected || []);
              setLocked(!!d.locked);
              setPantry(d.pantry || []);
              setCheckedShop(d.checkedShop || []);
              setPortions(migratePortions(d.portions || {}, d._v));
              setBabyMode(d.babyMode !== undefined ? d.babyMode : true);
              R.current.babyMode = d.babyMode !== undefined ? d.babyMode : true;
              setDefaultPortion(migrateDefault(d.defaultPortion, d._v));
              R.current.defaultPortion = migrateDefault(d.defaultPortion, d._v);
              setCustomItems(d.customItems || []);
              R.current.customItems = d.customItems || [];
              setViewMode(d.viewMode || "shop");
              R.current.viewMode = d.viewMode || "shop";
              setOpenRecipe(d.openRecipe !== undefined ? d.openRecipe : null);
              R.current.openRecipe = d.openRecipe !== undefined ? d.openRecipe : null;
              setBrowseOpen(!!d.browseOpen);
              R.current.browseOpen = !!d.browseOpen;
              setBrowseDetail(d.browseDetail !== undefined ? d.browseDetail : null);
              R.current.browseDetail = d.browseDetail !== undefined ? d.browseDetail : null;
              setHaveAllForMeals(d.haveAllForMeals || []);
              R.current.haveAllForMeals = d.haveAllForMeals || [];
              setExcludeFoods(d.excludeFoods || []);
              R.current.excludeFoods = d.excludeFoods || [];
              setOmitFoods(d.omitFoods || []);
              R.current.omitFoods = d.omitFoods || [];
              setMealFilters(d.mealFilters || { on: true, picks: [] });
              setKeepAwake(d.keepAwake !== false);
              R.current.mealFilters = d.mealFilters || { on: true, picks: [] };
              loaded.current = true;
              return;
            }
          }
        }
      } catch (e) {}
      // Fresh start
      const fresh = pickDiverseWeek();
      R.current.week = fresh;
      setWeek(fresh);
      loaded.current = true;
      persist();
    })();
  }, []);

  function persist() {
    const data = { ...R.current, _ts: Date.now(), _v: 9 };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
    try {
      if (window.storage) window.storage.set(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  // One timer at a time, so an older message's timer can't erase a newer message early
  const toastTimerRef = useRef(null);
  function showToast(msg) {
    clearTimeout(toastTimerRef.current);
    setToast(msg);
    setUndoAction(null);
    undoRef.current = null;
    toastTimerRef.current = setTimeout(() => setToast(""), 2500);
  }

  function showUndoToast(msg, undoFn) {
    clearTimeout(toastTimerRef.current);
    setToast(msg);
    undoRef.current = undoFn;
    setUndoAction(() => undoFn);
    toastTimerRef.current = setTimeout(() => { setToast(""); setUndoAction(null); undoRef.current = null; }, 5000);
  }

  function runUndo() {
    if (undoRef.current) undoRef.current();
    undoRef.current = null;
    setUndoAction(null);
    setToast("");
  }

  // === HANDLERS ===
  function toggleSelect(id) {
    if (R.current.locked) return;
    const cur = R.current.selected;
    const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
    R.current.selected = next;
    setSelected(next);
    persist();
  }

  function planMyWeek(count) {
    // Fresh balanced pick, auto-select the first `count`, jump to portions
    const fresh = pickWithFilters(R.current.week, []);
    const chosen = fresh.slice(0, count);
    R.current.week = fresh;
    R.current.selected = chosen;
    R.current.locked = true;
    R.current.step = 2;
    setWeek(fresh);
    setSelected(chosen);
    setLocked(true);
    setStep(2);
    setPlanOpen(false);
    persist();
    showToast(count + " meals picked \u2014 set your portions");
  }

  function swapMeal(mealId) {
    if (R.current.locked) return;
    // Replace one meal with a new pick that respects diversity + exclusions
    const others = R.current.week.filter(id => id !== mealId);
    const fresh = pickWithFilters(R.current.week, others);
    // fresh = others + new picks; find one that isn't in others (or the meal being swapped out)
    const newMeal = fresh.find(id => !others.includes(id) && id !== mealId);
    if (!newMeal) { showToast("No other meals match your filters"); return; }
    const idx = R.current.week.indexOf(mealId);
    const nextWeek = [...R.current.week];
    nextWeek[idx] = newMeal;
    R.current.week = nextWeek;
    // Deselect the swapped-out meal if selected
    R.current.selected = (R.current.selected || []).filter(id => id !== mealId);
    setWeek(nextWeek);
    setSelected(R.current.selected);
    persist();
  }

  function shuffle() {
    if (R.current.locked) return;
    const keepers = R.current.selected || [];
    // Exclude un-selected meals from this week + any meals with avoided foods
    const fresh = pickWithFilters(R.current.week.filter(id => !keepers.includes(id)), keepers);
    R.current.week = fresh;
    setWeek(fresh);
    persist();
    const f = R.current.mealFilters;
    if (filtersActive(f) && fresh.length < 10) showToast("Only " + fresh.length + " meals match your filters");
  }

  function saveSelections() {
    if (R.current.selected.length === 0) { showToast("Pick at least one meal"); return; }
    R.current.locked = true;
    setLocked(true);
    persist();
  }

  function unlock() {
    R.current.locked = false;
    setLocked(false);
    persist();
  }

  function goToStep(n) {
    R.current.step = n;
    setStep(n);
    persist();
  }

  function togglePantry(item) {
    const cur = R.current.pantry;
    const next = cur.includes(item) ? cur.filter(x => x !== item) : [...cur, item];
    R.current.pantry = next;
    setPantry(next);
    persist();
  }

  function toggleShop(item) {
    const cur = R.current.checkedShop;
    const next = cur.includes(item) ? cur.filter(x => x !== item) : [...cur, item];
    R.current.checkedShop = next;
    setCheckedShop(next);
    persist();
  }

  function setPortion(mealId, amount) {
    const next = { ...R.current.portions, [mealId]: amount };
    R.current.portions = next;
    setPortions(next);
    persist();
  }

  function addMealToWeek(mealId) {
    const curWeek = R.current.week;
    const curSel = R.current.selected;
    const nextWeek = curWeek.includes(mealId) ? curWeek : [...curWeek, mealId];
    const nextSel = curSel.includes(mealId) ? curSel : [...curSel, mealId];
    R.current.week = nextWeek;
    R.current.selected = nextSel;
    setWeek(nextWeek);
    setSelected(nextSel);
    persist();
    showToast("Added to your week");
  }

  function removeMealFromWeek(mealId) {
    const nextSel = R.current.selected.filter(id => id !== mealId);
    R.current.selected = nextSel;
    setSelected(nextSel);
    persist();
    showToast("Removed from your week");
  }

  function shareMeal(meal) {
    const factor = factorFor(meal);
    const text = [
      meal.name,
      "",
      "Ingredients:",
      ...meal.ingredients.map(ing => `- ${scaleQty(ing.qty, factor, ing.item)} ${ing.item}`),
      "",
      "Steps:",
      ...buildStepAmounts(meal, factor).map((st, i) => `${i+1}. ${st.text}`),
    ].join("\n");
    if (navigator.share) {
      navigator.share({ title: meal.name, text }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(
        () => showToast("Recipe copied!"),
        () => showToast("Couldn't copy — try sharing manually")
      );
    } else {
      showToast("Sharing not supported on this browser");
    }
  }

  function toggleBabyMode() {
    const next = !R.current.babyMode;
    R.current.babyMode = next;
    setBabyMode(next);
    persist();
  }

  function setDefaultPortionValue(amount) {
    R.current.defaultPortion = amount;
    setDefaultPortion(amount);
    persist();
  }

  function setViewModeAndPersist(mode) {
    R.current.viewMode = mode;
    setViewMode(mode);
    persist();
  }

  function setOpenRecipeAndPersist(id) {
    R.current.openRecipe = id;
    setOpenRecipe(id);
    persist();
  }

  function setBrowseOpenAndPersist(v) {
    R.current.browseOpen = v;
    setBrowseOpen(v);
    persist();
  }

  function setBrowseDetailAndPersist(id) {
    R.current.browseDetail = id;
    setBrowseDetail(id);
    persist();
  }

  function addCustomItem(text) {
    const trimmed = (text || "").trim();
    if (!trimmed) return;
    // Support multi-line: split on newlines and commas
    const items = trimmed.split(/[\n,]+/).map(s => s.trim()).filter(Boolean);
    const existing = R.current.customItems || [];
    const next = [...existing];
    items.forEach(it => {
      if (!next.some(x => x.text.toLowerCase() === it.toLowerCase())) {
        next.push({ text: it, id: Date.now() + Math.random(), aisle: guessAisle(it) });
      }
    });
    R.current.customItems = next;
    setCustomItems(next);
    persist();
  }

  function removeCustomItem(id) {
    const removed = (R.current.customItems || []).find(x => x.id === id);
    const next = (R.current.customItems || []).filter(x => x.id !== id);
    R.current.customItems = next;
    setCustomItems(next);
    persist();
    if (removed) {
      showUndoToast('Removed "' + removed.text + '"', () => {
        const back = [...(R.current.customItems || []), removed];
        R.current.customItems = back;
        setCustomItems(back);
        persist();
      });
    }
  }

  function removeMealFromWeek(mealId) {
    const meal = MEALS.find(m => m.id === mealId);
    const prevSelected = [...(R.current.selected || [])];
    R.current.selected = prevSelected.filter(id => id !== mealId);
    setSelected(R.current.selected);
    persist();
    showUndoToast('Removed "' + (meal ? meal.name : "meal") + '"', () => {
      R.current.selected = prevSelected;
      setSelected(prevSelected);
      persist();
    });
  }

  function toggleHaveAll(mealId) {
    const cur = R.current.haveAllForMeals || [];
    const next = cur.includes(mealId) ? cur.filter(id => id !== mealId) : [...cur, mealId];
    R.current.haveAllForMeals = next;
    setHaveAllForMeals(next);
    persist();
  }

  function moveSelectedMeal(mealId, direction) {
    const cur = R.current.selected || [];
    const idx = cur.indexOf(mealId);
    if (idx === -1) return;
    const newIdx = direction === "up" ? idx - 1 : idx + 1;
    if (newIdx < 0 || newIdx >= cur.length) return;
    const next = [...cur];
    [next[idx], next[newIdx]] = [next[newIdx], next[idx]];
    R.current.selected = next;
    setSelected(next);
    persist();
  }

  function toggleCookIngredient(mealId, item) {
    setCookIngredientsChecked(prev => {
      const cur = prev[mealId] || [];
      const next = cur.includes(item) ? cur.filter(i => i !== item) : [...cur, item];
      return { ...prev, [mealId]: next };
    });
  }

  function toggleExcludeFood(food) {
    const cur = R.current.excludeFoods || [];
    const next = cur.includes(food) ? cur.filter(f => f !== food) : [...cur, food];
    R.current.excludeFoods = next;
    setExcludeFoods(next);
    persist();
  }

  function toggleOmitFood(food) {
    const cur = R.current.omitFoods || [];
    const next = cur.includes(food) ? cur.filter(f => f !== food) : [...cur, food];
    R.current.omitFoods = next;
    setOmitFoods(next);
    persist();
  }

  // All meal IDs that should be hidden because they contain an excluded food
  // Meals hidden by the Step 1 filters (only when filters are on)
  function filteredOutIds() {
    const f = R.current.mealFilters;
    if (!filtersActive(f)) return [];
    return MEALS.filter(m => !mealPassesFilters(m, f)).map(m => m.id);
  }
  // Pick a week honoring avoided foods + filters. softExclude (e.g. this week's meals) is dropped
  // if the filters leave too few meals, so we reuse recent meals instead of leaving blank spots.
  function pickWithFilters(softExclude, keepIds) {
    const hard = [...new Set([...excludedMealIds(), ...filteredOutIds()])];
    let ids = pickDiverseWeek([...new Set([...softExclude, ...hard])], keepIds);
    if (ids.length < 10) {
      const more = pickDiverseWeek(hard, ids).filter(id => !ids.includes(id));
      ids = [...ids, ...more].slice(0, 10);
    }
    return ids;
  }
  function matchingMealCount(f) {
    const avoid = new Set(excludedMealIds());
    return MEALS.filter(m => !avoid.has(m.id) && mealPassesFilters(m, f)).length;
  }
  function updateMealFilters(next) {
    R.current.mealFilters = next;
    setMealFilters(next);
    persist();
  }
  function toggleFilterPick(key) {
    const cur = R.current.mealFilters || { on: true, picks: [] };
    const picks = cur.picks.includes(key) ? cur.picks.filter(k => k !== key) : [...cur.picks, key];
    updateMealFilters({ on: true, picks });
  }
  // Re-pick the unselected spots with the current filters (keeps meals already checked)
  function applyFiltersNow() {
    setFiltersOpen(false);
    if (R.current.locked) { showToast("Filters saved \u2014 tap Edit to reshuffle"); return; }
    shuffle();
  }

  function excludedMealIds() {
    const list = R.current.excludeFoods || [];
    if (!list.length) return [];
    return MEALS.filter(m => mealHasExcludedFood(m, list)).map(m => m.id);
  }

  // Does a meal contain an excluded food? (checks name + ingredients)
  function mealHasExcludedFood(meal, excludeList) {
    if (!excludeList || excludeList.length === 0) return false;
    const hay = (meal.name + " " + meal.ingredients.map(i => i.item).join(" ")).toLowerCase();
    return excludeList.some(food => hay.includes(food.toLowerCase()));
  }

  function openCookMode(mealId) {
    setCookMealId(mealId);
    setCookStep(0);
    setCookTimers([]);
    beepedTimersRef.current = new Set();
  }

  function closeCookMode() {
    setCookMealId(null);
    setCookStep(0);
    setCookTimers([]);
    beepedTimersRef.current = new Set();
  }

  function startCookTimer(seconds, label) {
    const newTimer = { id: Date.now() + Math.random(), label: label || "Timer", seconds, startedAt: Date.now() };
    setCookTimers(prev => [...prev, newTimer]);
    setCookTimerTick(0);
  }

  function dismissCookTimer(timerId) {
    setCookTimers(prev => prev.filter(t => t.id !== timerId));
    beepedTimersRef.current.delete(timerId);
  }

  function startNewWeek() {
    // Snapshot old state for undo
    const snapshot = JSON.parse(JSON.stringify(R.current));
    const fresh = pickWithFilters(R.current.week, []);
    // Preserve "settings" type values across weeks
    const keepBaby = R.current.babyMode !== undefined ? R.current.babyMode : true;
    const keepDefault = R.current.defaultPortion !== undefined ? R.current.defaultPortion : 6;
    const keepCustom = R.current.customItems || [];
    const keepExclude = R.current.excludeFoods || [];
    const keepOmit = R.current.omitFoods || [];
    const keepFilters = R.current.mealFilters || { on: true, picks: [] };
    R.current = { mealFilters: keepFilters, keepAwake: R.current.keepAwake, step: 1, week: fresh, selected: [], locked: false, pantry: [], checkedShop: [], portions: {}, babyMode: keepBaby, defaultPortion: keepDefault, customItems: keepCustom, viewMode: "shop", openRecipe: null, browseOpen: false, browseDetail: null, haveAllForMeals: [], excludeFoods: keepExclude, omitFoods: keepOmit };
    setStep(1);
    setWeek(fresh);
    setSelected([]);
    setLocked(false);
    setPantry([]);
    setCheckedShop([]);
    setPortions({});
    setViewMode("shop");
    setOpenRecipe(null);
    setHaveAllForMeals([]);
    setConfirmNew(false);
    setMenuOpen(false);
    persist();
    showUndoToast("New week started", () => {
      R.current = snapshot;
      setStep(snapshot.step || 1);
      setWeek(snapshot.week || []);
      setSelected(snapshot.selected || []);
      setLocked(!!snapshot.locked);
      setPantry(snapshot.pantry || []);
      setCheckedShop(snapshot.checkedShop || []);
      setPortions(snapshot.portions || {});
      setViewMode(snapshot.viewMode || "shop");
      setOpenRecipe(snapshot.openRecipe || null);
      setHaveAllForMeals(snapshot.haveAllForMeals || []);
      persist();
    });
  }

  function resetWeek() {
    R.current.pantry = [];
    R.current.checkedShop = [];
    setPantry([]);
    setCheckedShop([]);
    setConfirmReset(false);
    setMenuOpen(false);
    showToast("Pantry & shopping reset");
    persist();
  }

  // === BACKUP / RESTORE (copy-paste, works in sandbox) ===
  function generateBackupText() {
    const data = {
      step: R.current.step,
      week: R.current.week,
      selected: R.current.selected,
      locked: R.current.locked,
      pantry: R.current.pantry,
      checkedShop: R.current.checkedShop,
      portions: R.current.portions || {},
      babyMode: R.current.babyMode !== undefined ? R.current.babyMode : true,
      defaultPortion: R.current.defaultPortion !== undefined ? R.current.defaultPortion : 6,
      customItems: R.current.customItems || [],
      viewMode: R.current.viewMode || "shop",
      openRecipe: R.current.openRecipe !== undefined ? R.current.openRecipe : null,
      browseOpen: !!R.current.browseOpen,
      browseDetail: R.current.browseDetail !== undefined ? R.current.browseDetail : null,
      haveAllForMeals: R.current.haveAllForMeals || [],
      excludeFoods: R.current.excludeFoods || [],
      omitFoods: R.current.omitFoods || [],
      mealFilters: R.current.mealFilters || { on: true, picks: [] },
      _ts: Date.now(),
      _v: 9,
    };
    return JSON.stringify(data);
  }

  function copyBackup() {
    const text = generateBackupText();
    setImportText(text);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast("Copied! Paste into Drive/Notes"),
          () => showToast("Tap text below to copy manually")
        );
      } else {
        showToast("Tap text below to copy manually");
      }
    } catch (e) {
      showToast("Tap text below to copy manually");
    }
  }

  // ===== SHARE WEEK BY LINK (no server: the plan rides in the link itself) =====
  function encodeShare(obj) {
    const json = JSON.stringify(obj);
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function decodeShare(str) {
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(decodeURIComponent(escape(atob(b64 + "===".slice((b64.length + 3) % 4)))));
  }
  function buildShareUrl() {
    const c = R.current;
    const payload = { v: 1, w: c.week || [], s: c.selected || [], l: !!c.locked, st: c.step || 1,
      p: c.portions || {}, d: c.defaultPortion !== undefined ? c.defaultPortion : 6, b: c.babyMode !== undefined ? c.babyMode : true,
      pa: c.pantry || [], c: c.checkedShop || [], ci: c.customItems || [], h: c.haveAllForMeals || [] };
    return window.location.origin + window.location.pathname + "#share=" + encodeShare(payload);
  }
  function shareWeek() {
    const url = buildShareUrl();
    const n = (R.current.selected || []).length;
    const text = `Our meal plan${n ? ` (${n} meals)` : ""} \u2014 tap to open it in the app:`;
    if (navigator.share) {
      navigator.share({ title: "Our meal plan", text, url }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => showToast("Link copied \u2014 paste it in a text"), () => showToast("Couldn't copy the link"));
    } else {
      showToast("Sharing isn't supported on this browser");
    }
  }
  function clearShareHash() {
    try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
  }
  function acceptSharedWeek() {
    const p = pendingShare; if (!p) return;
    const snapshot = JSON.parse(JSON.stringify(R.current));
    // Shared: meals, servings, pantry, list checkmarks, extras. Kept as-is: this phone's avoid list and filters.
    R.current = { ...R.current, week: p.week, selected: p.selected, locked: p.locked, step: p.step, portions: p.portions,
      defaultPortion: p.defaultPortion, babyMode: p.babyMode, pantry: p.pantry, checkedShop: p.checkedShop,
      customItems: p.customItems, haveAllForMeals: p.haveAllForMeals, viewMode: "shop", openRecipe: null,
      browseOpen: false, browseDetail: null };
    const apply = (d) => {
      // Defaults matter on a brand-new phone, whose saved data may not have every field yet
      setStep(d.step || 1); setWeek(d.week || []); setSelected(d.selected || []); setLocked(!!d.locked); setPortions(d.portions || {});
      setDefaultPortion(d.defaultPortion !== undefined ? d.defaultPortion : 6); setBabyMode(d.babyMode !== undefined ? d.babyMode : true);
      setPantry(d.pantry || []); setCheckedShop(d.checkedShop || []);
      setCustomItems(d.customItems || []); setHaveAllForMeals(d.haveAllForMeals || []); setViewMode(d.viewMode || "shop");
      setOpenRecipe(d.openRecipe !== undefined ? d.openRecipe : null); setBrowseOpen(!!d.browseOpen); setBrowseDetail(d.browseDetail !== undefined ? d.browseDetail : null);
    };
    apply(R.current);
    persist();
    setPendingShare(null);
    clearShareHash();
    showUndoToast("Shared week loaded", () => {
      R.current = { ...snapshot, selected: snapshot.selected || [], pantry: snapshot.pantry || [], checkedShop: snapshot.checkedShop || [],
        portions: snapshot.portions || {}, customItems: snapshot.customItems || [], haveAllForMeals: snapshot.haveAllForMeals || [] };
      apply(R.current); persist();
    });
  }
  // ===== KEEP SCREEN AWAKE (Screen Wake Lock: Safari 16.4+, Home Screen app iOS 18.4+) =====
  // The phone drops the lock when you leave the app or lock the screen, so ask again whenever the app is visible.
  useEffect(() => {
    if (!("wakeLock" in navigator)) return;
    let cancelled = false;
    const acquire = async () => {
      if (!keepAwake || cancelled || document.visibilityState !== "visible" || wakeLockRef.current) return;
      try {
        const lock = await navigator.wakeLock.request("screen");
        if (cancelled || !keepAwake) { lock.release(); return; }
        wakeLockRef.current = lock;
        lock.addEventListener("release", () => { if (wakeLockRef.current === lock) wakeLockRef.current = null; });
      } catch (e) { /* not allowed right now (e.g. Low Power Mode) — try again on next tap/visit */ }
    };
    const release = () => { if (wakeLockRef.current) { wakeLockRef.current.release().catch(() => {}); wakeLockRef.current = null; } };
    if (keepAwake) acquire(); else release();
    const onVis = () => { if (document.visibilityState === "visible") acquire(); };
    document.addEventListener("visibilitychange", onVis);
    document.addEventListener("pointerdown", acquire); // some phones only grant it after a tap
    return () => { cancelled = true; document.removeEventListener("visibilitychange", onVis); document.removeEventListener("pointerdown", acquire); release(); };
  }, [keepAwake]);
  function setKeepAwakeValue(v) { R.current.keepAwake = v; setKeepAwake(v); persist(); }

  // Turn a share code into a pending week (or null if it isn't valid)
  function parseShare(code) {
    try {
      const raw = decodeShare(code);
      const valid = new Set(MEALS.map(m => m.id));
      const ids = a => (Array.isArray(a) ? a : []).filter(id => valid.has(id));
      const week = ids(raw.w);
      if (!week.length) return false;
      setPendingShare({
        week, selected: ids(raw.s).filter(id => week.includes(id)), locked: !!raw.l,
        step: Math.min(4, Math.max(1, parseInt(raw.st) || 1)),
        portions: raw.p && typeof raw.p === "object" ? raw.p : {},
        defaultPortion: Math.min(14, Math.max(2, parseInt(raw.d) || 6)), babyMode: raw.b !== false,
        pantry: Array.isArray(raw.pa) ? raw.pa : [], checkedShop: Array.isArray(raw.c) ? raw.c : [],
        customItems: Array.isArray(raw.ci) ? raw.ci : [], haveAllForMeals: ids(raw.h),
      });
      return true;
    } catch (e) {
      return false;
    }
  }
  // A #share= link (on open, or when the app is already open) waits for "Load this week" before replacing anything
  useEffect(() => {
    const check = () => {
      const h = window.location.hash || "";
      if (!h.startsWith("#share=")) return;
      if (!parseShare(h.slice(7))) {
        clearShareHash();
        setTimeout(() => showToast("That share link didn't work \u2014 ask for a new one"), 600);
      }
    };
    check();
    window.addEventListener("hashchange", check);
    return () => window.removeEventListener("hashchange", check);
  }, []);

  function restoreFromText() {
    const text = importText.trim();
    if (!text) { showToast("Paste your backup code first"); return; }
    const shareMatch = text.match(/#share=([A-Za-z0-9_-]+)/);
    if (shareMatch) {
      if (parseShare(shareMatch[1])) { setShowImport(false); setImportText(""); }
      else showToast("That share link didn't work \u2014 ask for a new one");
      return;
    }
    try {
      const d = JSON.parse(text);
      if (!d || !d.week || !Array.isArray(d.week)) {
        showToast("Invalid backup code");
        return;
      }
      R.current = {
        step: d.step || 1,
        week: d.week || [],
        selected: d.selected || [],
        locked: !!d.locked,
        pantry: d.pantry || [],
        checkedShop: d.checkedShop || [],
        portions: migratePortions(d.portions || {}, d._v),
        babyMode: d.babyMode !== undefined ? d.babyMode : true,
        defaultPortion: migrateDefault(d.defaultPortion, d._v),
        customItems: d.customItems || [],
        viewMode: d.viewMode || "shop",
        openRecipe: d.openRecipe !== undefined ? d.openRecipe : null,
        browseOpen: !!d.browseOpen,
        browseDetail: d.browseDetail !== undefined ? d.browseDetail : null,
        haveAllForMeals: d.haveAllForMeals || [],
        excludeFoods: d.excludeFoods || [],
        omitFoods: d.omitFoods || [],
        mealFilters: d.mealFilters || { on: true, picks: [] },
      };
      setStep(R.current.step);
      setWeek(R.current.week);
      setSelected(R.current.selected);
      setLocked(R.current.locked);
      setPantry(R.current.pantry);
      setCheckedShop(R.current.checkedShop);
      setPortions(R.current.portions);
      setBabyMode(R.current.babyMode);
      setDefaultPortion(R.current.defaultPortion);
      setCustomItems(R.current.customItems);
      setViewMode(R.current.viewMode);
      setOpenRecipe(R.current.openRecipe);
      setBrowseOpen(R.current.browseOpen);
      setBrowseDetail(R.current.browseDetail);
      setHaveAllForMeals(R.current.haveAllForMeals);
      setExcludeFoods(R.current.excludeFoods);
      setOmitFoods(R.current.omitFoods);
      setMealFilters(R.current.mealFilters);
      persist();
      showToast("Restored!");
      setShowImport(false);
      setImportText("");
    } catch (err) {
      showToast("Couldn't read that code");
    }
  }

  // === DERIVED DATA ===
  const weekMeals = week.map(id => MEALS.find(m => m.id === id)).filter(Boolean);
  const selectedMeals = selected.map(id => MEALS.find(m => m.id === id)).filter(Boolean);

  // Get scaling factor for a meal based on user's portion selection
// Estimate hands-on prep time (chopping/dicing/slicing) for a meal, scaled by serving factor.
// Based on typical home-cook speeds: dicing 3 chicken breasts ~12-15 min, an onion ~3 min, etc.
// Returns minutes (rounded).
function estimatePrepMinutes(meal, factor) {
  factor = factor || 1;
  const stepText = meal.steps.join(" ").toLowerCase();
  let minutes = 0;

  // --- Protein prep (the biggest time sink) ---
  const proteinStr = (meal.protein || "").toLowerCase();
  // Only count if a step actually cuts the PROTEIN (not broth/stock, which contain "chicken"/"beef")
  const cutsProtein = /\b(dice|cube|slice|strip|chunk|cut)[a-z ]*\b(chicken|beef|steak|sirloin|flank|breast|thigh|tender)/.test(stepText)
                   || /\b(chicken|beef|steak|sirloin|flank|breast|thigh|tender)[a-z ]*\b(into|thin)/.test(stepText);
  if (cutsProtein) {
    const isTender = /tender/.test(proteinStr); // tenders are pre-cut strips, halve fast
    // Quick-tagged meals are designed for speed — assume pre-cut/rotisserie protein is used
    const isQuickMeal = (meal.tags || []).includes("quick");
    const protMult = isQuickMeal ? 0.4 : 1;
    if (/chicken/.test(proteinStr)) minutes += (isTender ? 6 : 11) * factor * protMult;
    else if (/steak|sirloin|flank|beef chuck/.test(proteinStr)) minutes += 10 * factor * protMult; // slicing thin
    else if (/beef/.test(proteinStr) && !/ground/.test(proteinStr)) minutes += 10 * factor * protMult;
    // ground meats: no cutting, skip
  }
  // Pounding/butterflying chicken
  if (/pound|butterfly|flatten/.test(stepText) && /chicken/.test(proteinStr)) minutes += 4 * factor;
  // Forming meatballs / patties (scales with meat quantity)
  if (/roll into|form (into )?(meatball|patties|patty|logs|kofta)/.test(stepText)) minutes += 6 * factor;
  // Breading station
  if (/dredge|breading|bread each|coat in (the )?(flour|breadcrumb|panko)/.test(stepText)) minutes += 5 * factor;

  // --- Vegetable/aromatic prep (scales, but less steeply — many are fixed small counts) ---
  // Per-ingredient time by cut type. Only count if the ingredient is actually prepped in steps.
  const vegTimes = [
    { re: /\bonion/, mince: 3, dice: 3, slice: 2.5 },        // (we omit onions, but keep for safety)
    { re: /\bbell pepper|\bpepper\b/, dice: 2.5, slice: 2 },
    { re: /\bcarrot/, dice: 3, slice: 2, shred: 2.5 },
    { re: /\bcelery/, dice: 2, slice: 1.5 },
    { re: /\bpotato|\bsweet potato/, dice: 4, cube: 4, slice: 3 },
    { re: /\bmushroom/, slice: 3 },
    { re: /\bbroccoli|\bcauliflower/, floret: 3 },
    { re: /\bzucchini|\bsquash/, dice: 2.5, slice: 2 },
    { re: /\bcabbage/, shred: 3, slice: 3 },
    { re: /\bgarlic/, mince: 2 },
    { re: /\bginger/, mince: 1.5 },
    { re: /\btomato/, dice: 2 },
    { re: /\bcucumber/, dice: 2 },
    { re: /\blettuce/, shred: 1.5, chop: 1.5 },
    { re: /\bspinach|\bkale|\bgreens/, chop: 1 },
    { re: /\bparsley|\bcilantro|\bbasil|\bherb/, chop: 1.5 },
    { re: /\bscallion|\bgreen onion/, slice: 1.5 },
  ];
  const cutVerbs = ["mince","dice","cube","slice","shred","floret","chop"];
  meal.ingredients.forEach(ing => {
    const item = ing.item.toLowerCase();
    for (const vt of vegTimes) {
      if (!vt.re.test(item)) continue;
      // Does a step actually cut this? Look for a cut verb near the veg name, or generically.
      const isCut = new RegExp("(dice|chop|slice|mince|shred|cube|floret|cut)[a-z ,]*" + item.split(" ").pop()).test(stepText)
                 || new RegExp(item.split(" ").pop() + "[a-z ,]*(diced|chopped|sliced|minced|shredded)").test(stepText)
                 || cutVerbs.some(v => vt[v] !== undefined && stepText.includes(v));
      if (!isCut) break;
      // Pick the cut type mentioned, else the smallest listed time
      let t = null;
      if (/mince/.test(stepText) && vt.mince) t = vt.mince;
      else if (/shred/.test(stepText) && vt.shred) t = vt.shred;
      else if (/dice/.test(stepText) && vt.dice) t = vt.dice;
      else if (/cube/.test(stepText) && vt.cube) t = vt.cube;
      else if (/floret/.test(stepText) && vt.floret) t = vt.floret;
      else if (/slice/.test(stepText) && vt.slice) t = vt.slice;
      else if (/chop/.test(stepText) && vt.chop) t = vt.chop;
      if (t === null) { const vals = cutVerbs.map(v=>vt[v]).filter(x=>x!==undefined); t = vals.length?Math.min(...vals):0; }
      // Aromatics (garlic/ginger/herbs) barely scale; produce scales at ~60% of factor
      const isAromatic = /garlic|ginger|parsley|cilantro|basil|herb/.test(item);
      const scale = isAromatic ? 1 : (0.5 + 0.5 * factor); // half fixed, half scaling
      minutes += t * scale;
      break;
    }
  });

  return Math.round(minutes);
}

// Crockpot meals: meal.time is the hands-on prep to load the cooker; meal.slow is the cook time.
function isCrock(meal) { return !!(meal && meal.tags && meal.tags.includes("crockpot")); }
function crockInitialSteps(meal) {
  const i = meal.steps.findIndex(st => /Cover and cook|^Cover\b/.test(st));
  return i > 0 ? meal.steps.slice(0, i) : meal.steps;
}
// Label shown wherever a meal's time is displayed. prepMin overrides the stated prep (big batches).
function timeLabel(meal, prepMin) {
  if (isCrock(meal)) return `${prepMin ? prepMin + " min" : meal.time} prep \u00B7 \uD83C\uDF72 ${meal.slow}`;
  return prepMin ? `~${prepMin} min` : meal.time;
}

// Total realistic time = active cook time (from meal.time) with prep folded in.
// meal.time already includes SOME prep at base servings; we surface the prep portion and
// add extra when servings exceed the base.
function estimateTotalMinutes(meal, factor) {
  const stated = parseInt(meal.time) || 30;
  // Crockpot: only the work before the lid goes on counts toward the prep shown
  const m = isCrock(meal) ? { ...meal, steps: crockInitialSteps(meal) } : meal;
  const prepAtFactor = estimatePrepMinutes(m, factor);
  const prepAtBase = estimatePrepMinutes(m, 1);
  // The stated time assumes base prep; add only the *extra* prep from scaling up
  const extra = Math.max(0, prepAtFactor - prepAtBase);
  return { total: stated + extra, prep: prepAtFactor, extra };
}

  function factorFor(meal) {
    const base = getProteinBase(meal.protein);
    // Eggs: value stored is egg count. Meats: value stored is SERVINGS.
    if (base.unit === "egg") {
      const chosen = portions[meal.id] !== undefined ? portions[meal.id] : base.amount;
      return chosen / base.amount;
    }
    // Meats: defaultPortion = servings, individual portions also in servings
    const chosenServings = portions[meal.id] !== undefined ? portions[meal.id] : defaultPortion;
    const chosenLbs = servingsToLbs(chosenServings);
    return chosenLbs / base.amount;
  }

// Combine multiple qty strings into ONE summed display.
// e.g. ["1 cup rice", "1 cup", "2 cups"] -> "4 cups"
// e.g. ["3 lbs", "1 lb"] -> "4 lbs"
// If units mismatch (e.g. "1 cup" + "2 tbsp"), show with " + ".
function combineQtys(qtys) {
  if (!qtys || qtys.length === 0) return "";
  if (qtys.length === 1) {
    // Convert a lone container qty to oz-first format for consistency
    const one = qtys[0];
    const cm = one.match(/^(\d+)\s+(cans?|jars?|bags?|boxes?|bottles?|pouches?)\s*\(([\d.]+)\s*oz(?:\s*each)?\)(.*)$/i);
    if (cm) {
      const cnt = parseInt(cm[1]);
      const unit = cm[2].toLowerCase().replace(/s$/,"").replace(/boxe$/,"box").replace(/pouche$/,"pouch");
      const ozEach = parseFloat(cm[3]);
      const rest = (cm[4]||"").trim();
      const totalOz = cnt * ozEach;
      const ozStr = Number.isInteger(totalOz) ? String(totalOz) : totalOz.toFixed(1);
      const pUnit = cnt > 1 ? (unit === "box" ? "boxes" : unit === "pouch" ? "pouches" : unit + "s") : unit;
      return `${ozStr} oz (~${cnt} ${pUnit})${rest ? " " + rest : ""}`;
    }
    return one;
  }

  // Group by unit
  function parseNum(str) {
    str = str.trim();
    const mixed = str.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    if (mixed) return parseInt(mixed[1]) + parseInt(mixed[2]) / parseInt(mixed[3]);
    const frac = str.match(/^(\d+)\/(\d+)$/);
    if (frac) return parseInt(frac[1]) / parseInt(frac[2]);
    const n = parseFloat(str);
    return isNaN(n) ? null : n;
  }
  function formatNum(n) {
    if (n >= 1 && Math.abs(n - Math.round(n)) < 0.05) return String(Math.round(n));
    const fracs = [[0.25,"1/4"],[0.33,"1/3"],[0.5,"1/2"],[0.67,"2/3"],[0.75,"3/4"]];
    const whole = Math.floor(n);
    const rem = n - whole;
    for (const [val, str] of fracs) {
      if (Math.abs(rem - val) < 0.06) return whole > 0 ? `${whole} ${str}` : str;
    }
    return (Math.round(n * 10) / 10).toString().replace(/\.0$/, "");
  }

  // Parse each qty into { count, unit, parens }
  function parseOne(qtyStr) {
    if (!qtyStr) return null;
    const m = qtyStr.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d*\.?\d+)(\s|$)(.*)/);
    if (!m) return null;
    const count = parseNum(m[1].trim());
    if (count === null) return null;
    let rest = (m[3] || "").trim();
    // Strip parenthetical hints like "(2 1/2 lbs)" - keep them out of the unit
    let parenHint = "";
    rest = rest.replace(/\s*\(([^)]+)\)/, (full, p) => { parenHint = p; return ""; }).trim();
    // Split rest into "unit" (first word) and "noun" (the rest)
    // e.g. "lbs chicken breasts" -> unit "lb", noun "chicken breasts"
    const restParts = rest.split(/\s+/);
    const firstWord = (restParts[0] || "").toLowerCase();
    const remainingNoun = restParts.slice(1).join(" ");
    const unitNorm = firstWord
      .replace(/^lbs?$/, "lb")
      .replace(/^cups?$/, "cup")
      .replace(/^tbsps?$/, "tbsp")
      .replace(/^tsps?$/, "tsp")
      .replace(/^cans?$/, "can")
      .replace(/^jars?$/, "jar")
      .replace(/^bottles?$/, "bottle")
      .replace(/^bags?$/, "bag")
      .replace(/^boxes?$/, "box")
      .replace(/^packets?$/, "packet")
      .replace(/^pouches?$/, "pouch")
      .replace(/^slices?$/, "slice")
      .replace(/^cloves?$/, "clove")
      .replace(/^heads?$/, "head")
      .replace(/^stalks?$/, "stalk")
      .replace(/^pints?$/, "pint")
      .replace(/^loaves$/, "loaf")
      .replace(/^sticks?$/, "stick")
      .replace(/^bunch(es)?$/, "bunch")
      .replace(/^packs?$/, "pack")
      .replace(/^breasts?$/, "breast");
    // If firstWord is a recognized unit, keep noun separate; else treat whole rest as noun
    const KNOWN_UNITS = ["lb","cup","tbsp","tsp","can","jar","bottle","bag","box","packet","pouch","slice","clove","head","stalk","pint","loaf","stick","bunch","pack","breast","large","medium","small"];
    if (KNOWN_UNITS.includes(unitNorm)) {
      return { count, unit: unitNorm, noun: remainingNoun, parenHint };
    }
    // Whole rest is the "noun" with no unit (e.g. "bell peppers", "lemon")
    return { count, unit: "", noun: rest.toLowerCase(), parenHint };
  }

  const parsed = qtys.map(parseOne).filter(Boolean);
  if (parsed.length !== qtys.length) {
    // Fallback: comma list of original strings
    return qtys.join(" + ");
  }

  // Merge tsp / tbsp / cup of the same ingredient into ONE total (3 tsp = 1 tbsp, 16 tbsp = 1 cup)
  const TSP_PER = { tsp: 1, tbsp: 3, cup: 48 };
  const volGroups = {};
  const mergedParsed = [];
  parsed.forEach(p => {
    if (TSP_PER[p.unit] && !p.parenHint) {
      const k = (p.noun || "").toLowerCase();
      if (!volGroups[k]) { volGroups[k] = { noun: p.noun, tsp: 0, idx: mergedParsed.length }; mergedParsed.push(null); }
      volGroups[k].tsp += p.count * TSP_PER[p.unit];
    } else mergedParsed.push(p);
  });
  Object.values(volGroups).forEach(g => {
    const v = volumeParts(g.tsp);
    mergedParsed[g.idx] = { count: v.count, unit: v.unit, noun: g.noun, parenHint: "" };
  });
  parsed.length = 0;
  mergedParsed.forEach(p => parsed.push(p));

  // Group by (unit, noun) so we sum "1 lb chicken" + "2 lbs chicken" = "3 lbs chicken"
  // Normalize noun by stripping trailing 's' so "lemon" and "lemons" group together.
  const byKey = {};
  let parenSums = {};
  function normNoun(n) {
    if (!n) return "";
    // Naive: strip trailing 's' but not 'ss' (e.g. "glass" stays "glass")
    if (n.endsWith("s") && !n.endsWith("ss") && n.length > 2) return n.slice(0, -1);
    return n;
  }
  parsed.forEach(p => {
    const normalized = normNoun(p.noun);
    const key = p.unit + "::" + normalized;
    if (!byKey[key]) byKey[key] = { count: 0, unit: p.unit, noun: p.noun, normNoun: normalized };
    byKey[key].count += p.count;
    // Keep the longest noun spelling (which is usually the plural form)
    if (p.noun.length > byKey[key].noun.length) byKey[key].noun = p.noun;
    if (p.parenHint) {
      const hm = p.parenHint.match(/^([\d./\s]+?)(\s|$)(.*)/);
      if (hm) {
        const hCount = parseNum(hm[1].trim());
        const hRest = (hm[3] || "").trim().toLowerCase().replace(/^lbs?$/, "lb");
        if (hCount !== null) {
          const hKey = key + "||" + hRest;
          if (!parenSums[hKey]) parenSums[hKey] = { count: 0, rest: hRest, key };
          parenSums[hKey].count += hCount;
        }
      }
    }
  });

  // Pluralize units when count > 1. NOTE: tbsp/tsp don't pluralize in cooking.
  function pluralize(unit, count) {
    if (count <= 1) return unit;
    if (unit === "tbsp" || unit === "tsp") return unit; // unchanged
    if (["lb","cup","can","jar","bottle","bag","box","packet","pouch","slice","clove","head","stalk","pint","stick","bunch","pack","breast"].includes(unit)) return unit + "s";
    if (unit === "loaf") return "loaves";
    return unit;
  }

  const CONTAINER_UNITS = ["can","jar","bag","box","bottle","pouch"];
  const parts = Object.values(byKey).map(({ count, unit, noun, normNoun }) => {
    const fmt = formatNum(count);
    if (!unit && !noun) return fmt;
    if (!unit) return `${fmt} ${noun}`;
    const pUnit = pluralize(unit, count);

    // For container units with a known oz size, show total oz + approx container count
    if (CONTAINER_UNITS.includes(unit)) {
      // Find the matching paren sum (oz per container) for this key
      const keyPrefix = unit + "::" + normNoun;
      const ozEntry = Object.values(parenSums).find(ps => ps.key === keyPrefix && /oz/.test(ps.rest));
      // parenSums summed the per-container oz * count already? No—parenHint is per-line.
      // We stored hCount summed across lines; but each line's hint is the SAME per-can oz.
      // So parenSums.count = ozPerCan * numberOfLines, not total. Recompute below instead.
    }
    return noun ? `${fmt} ${pUnit} ${noun}` : `${fmt} ${pUnit}`;
  });

  // Override: rebuild container parts as "TOTAL oz (~N cans)" using per-line oz hints
  const containerParts = {};
  parsed.forEach(p => {
    if (!CONTAINER_UNITS.includes(p.unit)) return;
    if (!p.parenHint || !/oz/.test(p.parenHint)) return;
    const ozMatch = p.parenHint.match(/([\d.]+)\s*oz/);
    if (!ozMatch) return;
    const ozEach = parseFloat(ozMatch[1]);
    const normalized = normNoun(p.noun);
    const key = p.unit + "::" + normalized;
    if (!containerParts[key]) containerParts[key] = { unit: p.unit, noun: p.noun, normNoun: normalized, totalOz: 0, totalCount: 0 };
    containerParts[key].totalOz += ozEach * p.count;
    containerParts[key].totalCount += p.count;
    if (p.noun.length > containerParts[key].noun.length) containerParts[key].noun = p.noun;
  });

  // Replace matching parts with oz-first format
  const finalParts = [];
  Object.values(byKey).forEach(({ count, unit, noun, normNoun: nn }) => {
    const key = unit + "::" + nn;
    if (containerParts[key]) {
      const cp = containerParts[key];
      const ozPer = cp.totalOz / cp.totalCount;
      const approxCans = cp.totalOz / ozPer; // = totalCount, but keep for clarity
      const pUnit = pluralize(unit, Math.ceil(cp.totalCount));
      const ozStr = Number.isInteger(cp.totalOz) ? String(cp.totalOz) : cp.totalOz.toFixed(1);
      finalParts.push(`${ozStr} oz (~${formatNum(cp.totalCount)} ${pUnit})${cp.noun ? " " + cp.noun : ""}`);
    } else {
      const fmt = formatNum(count);
      if (!unit && !noun) finalParts.push(fmt);
      else if (!unit) finalParts.push(`${fmt} ${noun}`);
      else {
        const pUnit = pluralize(unit, count);
        finalParts.push(noun ? `${fmt} ${pUnit} ${noun}` : `${fmt} ${pUnit}`);
      }
    }
  });

  // Append summed paren hints if all parts share one (non-container only)
  const phKeys = Object.keys(parenSums);
  let parenStr = "";
  const onlyKey = Object.keys(byKey)[0];
  const onlyIsContainer = Object.keys(byKey).length === 1 && onlyKey && CONTAINER_UNITS.includes(onlyKey.split("::")[0]);
  if (phKeys.length === 1 && Object.keys(byKey).length === 1 && !onlyIsContainer) {
    const ph = parenSums[phKeys[0]];
    const fmt = formatNum(ph.count);
    let restOut = ph.rest;
    if (restOut === "lb" && ph.count > 1) restOut = "lbs";
    parenStr = ` (${fmt} ${restOut})`;
  }

  return finalParts.join(" + ") + parenStr;
}
  const shoppingMap = {};
  selectedMeals.forEach(meal => {
    if (haveAllForMeals.includes(meal.id)) return; // user already has everything for this meal
    const factor = factorFor(meal);
    meal.ingredients.forEach(ing => {
      const key = ing.item;
      const scaledQty = scaleQty(ing.qty, factor, ing.item);
      if (!shoppingMap[key]) {
        shoppingMap[key] = { item: ing.item, qtys: [scaledQty], aisle: ing.aisle, mealCount: 1, optional: !!ing.optional };
      } else {
        shoppingMap[key].qtys.push(scaledQty);
        shoppingMap[key].mealCount += 1;
        // Once an item is required by ANY meal, it's no longer optional
        if (!ing.optional) shoppingMap[key].optional = false;
      }
    });
  });
  const byAisle = {};
  Object.values(shoppingMap).forEach(x => {
    if (pantry.includes(x.item)) return;
    if (!byAisle[x.aisle]) byAisle[x.aisle] = [];
    byAisle[x.aisle].push(x);
  });

  // All ingredients for pantry step (with scaled qtys, before pantry filter)
  const allIngredients = {};
  Object.values(shoppingMap).forEach(x => {
    if (!allIngredients[x.aisle]) allIngredients[x.aisle] = [];
    allIngredients[x.aisle].push(x);
  });

  // ============ STYLES ============
  const s = {
    app: { fontFamily: "'Nunito', -apple-system, sans-serif", background: "#FAFAF7", minHeight: "100vh", paddingBottom: 120 },
    header: { background: "linear-gradient(135deg,#2d6a4f 0%,#40916c 50%,#52b788 100%)", color: "white", padding: "20px 16px 24px", position: "relative" },
    headerTitle: { fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: "-0.3px" },
    headerSub: { fontSize: 13, opacity: 0.9, marginTop: 4 },
    syncBtn: { background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.35)", color: "white", padding: "6px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer" },
    progress: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "16px 0 0", background: "white" },
    dot: (active, done) => ({ width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, background: done ? "#2d6a4f" : active ? "#2d6a4f" : "#e5e5e0", color: done || active ? "white" : "#888", transition: "all 0.25s" }),
    line: (done) => ({ width: 32, height: 2, background: done ? "#2d6a4f" : "#e5e5e0" }),
    container: { padding: "16px" },
    sectionTitle: { fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#1a1a1a", margin: "4px 0 12px" },
    card: (sel, dim) => ({ background: "white", border: sel ? "2px solid #2d6a4f" : "2px solid #eee", borderRadius: 14, padding: 14, marginBottom: 10, cursor: "pointer", opacity: dim ? 0.4 : 1, transition: "all 0.15s", boxShadow: sel ? "0 2px 8px rgba(45,106,79,0.15)" : "none" }),
    cardRow: { display: "flex", alignItems: "flex-start", gap: 12 },
    checkbox: (on) => ({ minWidth: 26, height: 26, borderRadius: 7, border: on ? "none" : "2px solid #bbb", background: on ? "#2d6a4f" : "white", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 14, fontWeight: 900, marginTop: 2 }),
    mealName: { fontSize: 15, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.3 },
    mealMeta: { fontSize: 12, color: "#666", marginTop: 4, display: "flex", gap: 10, flexWrap: "wrap" },
    tags: { display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" },
    tag: { fontSize: 10, background: "#e9f5ef", color: "#2d6a4f", padding: "2px 8px", borderRadius: 10, fontWeight: 700, textTransform: "uppercase" },
    emoji: { fontSize: 28, marginRight: 2 },
    btn: (variant) => ({
      padding: "14px 20px", borderRadius: 12, fontWeight: 800, fontSize: 15, cursor: "pointer", flex: 1,
      background: variant === "primary" ? "#2d6a4f" : variant === "amber" ? "#b45309" : variant === "ghost" ? "transparent" : "white",
      color: variant === "primary" || variant === "amber" ? "white" : "#2d6a4f",
      border: (variant === "ghost" || variant === "secondary") ? "2px solid #2d6a4f" : "none",
    }),
    stickyBar: { position: "fixed", bottom: 0, left: 0, right: 0, background: "white", borderTop: "1px solid #eee", padding: "12px 16px", display: "flex", gap: 10, zIndex: 50, boxShadow: "0 -4px 12px rgba(0,0,0,0.04)" },
    aisleHeader: { fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 700, color: "#2d6a4f", padding: "12px 0 6px", borderBottom: "2px solid #2d6a4f", marginBottom: 6, display: "flex", alignItems: "center", gap: 8 },
    shopRow: (checked) => ({ display: "flex", alignItems: "center", gap: 12, padding: "13px 4px", borderBottom: "1px solid #f2f2ef", cursor: "pointer", textDecoration: checked ? "line-through" : "none", opacity: checked ? 0.5 : 1 }),
    shopItem: { flex: 1, fontSize: 14, color: "#222" },
    qty: { fontSize: 12, color: "#888" },
    badge: { fontSize: 10, background: "#fff4e6", color: "#b45309", padding: "2px 6px", borderRadius: 8, fontWeight: 700 },
    recipeCard: { background: "white", borderRadius: 12, marginBottom: 10, overflow: "hidden", border: "1px solid #eee" },
    recipeHead: { padding: 14, display: "flex", alignItems: "center", gap: 10, cursor: "pointer" },
    recipeBody: { padding: "0 14px 14px", borderTop: "1px solid #f2f2ef" },
    stepNum: { minWidth: 24, height: 24, borderRadius: "50%", background: "#b45309", color: "white", fontSize: 12, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 8 },
    stepRow: { display: "flex", alignItems: "flex-start", padding: "6px 0", fontSize: 14, color: "#222", lineHeight: 1.4 },
    babyBox: { background: "#fff4e6", border: "1px solid #f4c77e", borderRadius: 10, padding: 12, marginTop: 12 },
    babyTitle: { fontSize: 12, fontWeight: 800, color: "#b45309", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 },
    babyText: { fontSize: 13, color: "#5a3a0a" },
    modal: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 16 },
    modalBox: { background: "white", borderRadius: 16, padding: 20, maxWidth: 420, width: "100%", maxHeight: "85vh", overflow: "auto" },
    toast: { position: "fixed", bottom: 100, left: "50%", transform: "translateX(-50%)", background: "#1a1a1a", color: "white", padding: "10px 18px", borderRadius: 10, fontSize: 13, fontWeight: 700, zIndex: 300, boxShadow: "0 4px 12px rgba(0,0,0,0.2)" },
    fontLink: {},
  };

  if (!loaded.current && week.length === 0) {
    return (
      <div style={s.app}>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />
        <div style={{ padding: 40, textAlign: "center", color: "#666" }}>{"Loading\u2026"}</div>
      </div>
    );
  }

  return (
    <div style={s.app}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      {/* HEADER */}
      <div style={s.header}>
        <h1 style={{ ...s.headerTitle, maxWidth: "40%" }}>Weekly Meals</h1>
        <div style={{ ...s.headerSub, maxWidth: "40%" }}>
          {step === 1 && "Pick your meals"}
          {step === 2 && "Set portion sizes"}
          {step === 3 && "What's in your pantry?"}
          {step === 4 && "Shop & cook"}
        </div>
        <div style={{ position: "absolute", top: 14, right: 10, display: "flex", gap: 5, alignItems: "center", flexWrap: "wrap", maxWidth: "58%", justifyContent: "flex-end" }}>
          <button style={{ ...s.syncBtn, padding: "6px 9px", fontSize: 14 }} onClick={() => setFinderOpen(true)} title="What can I make?">{"\uD83E\uDD58"}</button>
          <button style={{ ...s.syncBtn, padding: "6px 9px", fontSize: 14 }} onClick={() => setBrowseOpenAndPersist(true)} title="Browse all meals">{"\uD83D\uDD0D"}</button>
          <button style={{ ...s.syncBtn, padding: "6px 9px", fontSize: 14 }} onClick={() => setAvoidOpen(true)} title="Foods to avoid">{"\uD83D\uDEAB"}</button>
          <button style={s.syncBtn} onClick={() => setShowImport(true)}>{E.cloud} Sync</button>
          <button style={{ ...s.syncBtn, background: "rgba(180,83,9,0.25)", borderColor: "rgba(255,200,150,0.55)" }} onClick={() => setConfirmNew(true)} title="Start a fresh week">{"\uD83D\uDD04"} New</button>
        </div>
      </div>

      {/* PROGRESS */}
      <div style={s.progress}>
        <div style={{ ...s.dot(step === 1, step > 1), cursor: "pointer" }} onClick={() => goToStep(1)}>1</div>
        <div style={s.line(step > 1)}></div>
        <div style={{ ...s.dot(step === 2, step > 2), cursor: locked ? "pointer" : "default", opacity: locked ? 1 : 0.5 }} onClick={() => locked && goToStep(2)}>2</div>
        <div style={s.line(step > 2)}></div>
        <div style={{ ...s.dot(step === 3, step > 3), cursor: locked ? "pointer" : "default", opacity: locked ? 1 : 0.5 }} onClick={() => locked && goToStep(3)}>3</div>
        <div style={s.line(step > 3)}></div>
        <div style={{ ...s.dot(step === 4, false), cursor: locked ? "pointer" : "default", opacity: locked ? 1 : 0.5 }} onClick={() => locked && goToStep(4)}>4</div>
      </div>

      <div style={s.container}>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <div style={s.sectionTitle}>This week's options</div>
              {!locked && (
                <span style={{ fontSize: 13, fontWeight: 700, color: selected.length > 0 ? "#2d6a4f" : "#888" }}>
                  {selected.length}/{weekMeals.length} picked
                </span>
              )}
            </div>

            {!locked && (
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#e9f5ef", border: "1px solid #b8dec9", borderRadius: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 18 }}>{"\u2696\uFE0F"}</span>
                <div style={{ flex: 1, fontSize: 12, color: "#2d6a4f", fontWeight: 600 }}>
                  Cooking for <b>{defaultPortion} servings</b> {"\u2248"} {servingsToLbs(defaultPortion)} lbs protein. Times below adjust to this.
                </div>
                <select
                  value={defaultPortion}
                  onChange={e => setDefaultPortionValue(parseInt(e.target.value))}
                  style={{ fontSize: 13, fontWeight: 700, padding: "6px 8px", border: "2px solid #2d6a4f", borderRadius: 8, background: "white", color: "#2d6a4f", cursor: "pointer", appearance: "auto" }}
                >
                  {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            )}
            {!locked && (
              <div style={{ marginBottom: 10 }}>
                <button
                  onClick={() => setFiltersOpen(true)}
                  style={{ ...s.btn(filtersActive(mealFilters) ? "primary" : "ghost"), width: "100%", flex: "none", padding: "11px 14px", fontSize: 14 }}
                >{"\uD83C\uDF9B\uFE0F"} Filters{filtersActive(mealFilters) ? ` (${mealFilters.picks.length} on)` : mealFilters.picks.length ? " (off)" : ""}</button>
                {filtersActive(mealFilters) && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6, padding: "8px 10px", background: "#e9f5ef", border: "1px solid #b8dec9", borderRadius: 8, fontSize: 12, color: "#2d6a4f" }}>
                    <div style={{ flex: 1, fontWeight: 600 }}>Showing only: {mealFilters.picks.map(filterLabel).join(" \u00B7 ")}</div>
                    <button onClick={() => updateMealFilters({ ...mealFilters, on: false })}
                      style={{ border: "1px solid #2d6a4f", background: "white", color: "#2d6a4f", borderRadius: 6, padding: "4px 8px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Turn off</button>
                  </div>
                )}
              </div>
            )}
            {!locked && (
              <button
                onClick={() => setPlanOpen(true)}
                style={{ ...s.btn("primary"), width: "100%", flex: "none", marginBottom: 10, padding: "13px 14px", fontSize: 14 }}
              >{"\u26A1"} Plan my week for me</button>
            )}
            {!locked && selected.length < weekMeals.length && (
              <button
                onClick={() => {
                  const allIds = weekMeals.map(m => m.id);
                  R.current.selected = allIds;
                  setSelected(allIds);
                  persist();
                }}
                style={{ ...s.btn("ghost"), width: "100%", flex: "none", marginBottom: 12, padding: "10px 14px", borderStyle: "dashed", fontSize: 13 }}
              >{E.check} Pick all {weekMeals.length}</button>
            )}
            {!locked && selected.length > 0 && selected.length === weekMeals.length && (
              <button
                onClick={() => {
                  R.current.selected = [];
                  setSelected([]);
                  persist();
                }}
                style={{ ...s.btn("ghost"), width: "100%", flex: "none", marginBottom: 12, padding: "10px 14px", borderStyle: "dashed", fontSize: 13 }}
              >Clear all</button>
            )}
            {weekMeals.map(meal => {
              const sel = selected.includes(meal.id);
              const dim = locked && !sel;
              const haveAll = haveAllForMeals.includes(meal.id);
              return (
                <div key={meal.id} style={s.card(sel, dim)} onClick={() => toggleSelect(meal.id)}>
                  <div style={s.cardRow}>
                    <div style={s.checkbox(sel)}>{sel ? "\u2713" : ""}</div>
                    <span style={s.emoji}>
                      {meal.emoji}
                      {meal.tags.includes("quick") && <span style={{ fontSize: 18, marginLeft: 2 }}>{"\u26A1"}</span>}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={s.mealName}>{meal.name}</div>
                      <div style={s.mealMeta}>
                        {(() => {
                          const est = estimateTotalMinutes(meal, factorFor(meal));
                          if (isCrock(meal)) return <span>{E.clock} {timeLabel(meal, est.extra >= 5 ? est.total : 0)}{est.extra >= 5 && <span style={{ color: "#b45309", fontWeight: 700 }}> for {defaultPortion}</span>}</span>;
                          if (est.extra >= 5) return <span>{E.clock} ~{est.total} min <span style={{ color: "#b45309", fontWeight: 700 }}>for {defaultPortion}</span></span>;
                          if (est.prep >= 10) return <span>{E.clock} {meal.time} <span style={{ color: "#8a6d1a" }}>(~{est.prep}m prep)</span></span>;
                          return <span>{E.clock} {meal.time}</span>;
                        })()}
                        <span>{proteinEmoji(meal.protein)} {meal.protein.replace(/^[\d.]+\s*(lbs?|eggs?)\s*/i, "")}</span>
                      </div>
                      <div style={s.tags}>{meal.tags.map(t => <span key={t} style={s.tag}>{t === "sheetpan" ? "sheet pan" : t === "kids" ? "kid favorite" : t}</span>)}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    <button
                      onClick={(e) => { e.stopPropagation(); setBrowseDetailAndPersist(meal.id); setBrowseOpenAndPersist(true); }}
                      style={{ flex: 1, padding: "8px 12px", background: "transparent", border: "1px solid #ddd", color: "#555", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                    >{"\uD83D\uDCD6"} View recipe</button>
                    {!locked && (
                      <button
                        onClick={(e) => { e.stopPropagation(); swapMeal(meal.id); }}
                        style={{ padding: "8px 14px", background: "transparent", border: "1px solid #ddd", color: "#555", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                        title="Swap this meal"
                      >{"\u21BB"} Swap</button>
                    )}
                  </div>
                  {sel && (
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleHaveAll(meal.id); }}
                      style={{ marginTop: 6, width: "100%", padding: "8px 12px", background: haveAll ? "#2d6a4f" : "transparent", border: haveAll ? "2px solid #2d6a4f" : "2px dashed #b8b8b3", color: haveAll ? "white" : "#666", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                    >{haveAll ? "\u2713 Already have ingredients" : "+ Already have ingredients"}</button>
                  )}
                </div>
              );
            })}
          </>
        )}

        {/* STEP 2 - PORTIONS */}
        {step === 2 && (
          <>
            <div style={s.sectionTitle}>How much protein per meal?</div>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 14 }}>All ingredients scale to match.</div>

            {/* Baby mode toggle */}
            <div
              onClick={toggleBabyMode}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, background: babyMode ? "#fff4e6" : "white", border: babyMode ? "2px solid #f4c77e" : "2px solid #eee", borderRadius: 12, marginBottom: 10, cursor: "pointer" }}
            >
              <div style={s.checkbox(babyMode)}>{babyMode ? "\u2713" : ""}</div>
              <span style={{ fontSize: 24 }}>{E.baby}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>Include baby portions</div>
                <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{babyMode ? "Baby portion guide shown on recipes" : "Baby portion guide hidden"}</div>
              </div>
            </div>

            {/* Default portion size */}
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, background: "#e9f5ef", border: "2px solid #b8dec9", borderRadius: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 24 }}>{"\u2696\uFE0F"}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>Default servings (meats)</div>
                <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{defaultPortion} servings {"\u2248"} {servingsToLbs(defaultPortion)} lbs {"\u2022"} 6 oz per serving</div>
              </div>
              <select
                value={defaultPortion}
                onChange={e => setDefaultPortionValue(parseInt(e.target.value))}
                style={{ fontSize: 14, fontWeight: 700, padding: "10px 12px", border: "2px solid #2d6a4f", borderRadius: 8, background: "white", color: "#2d6a4f", cursor: "pointer", appearance: "auto" }}
              >
                {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(o => <option key={o} value={o}>{o} servings</option>)}
              </select>
            </div>

            {/* Week total */}
            {selectedMeals.length > 0 && (() => {
              let totalGrams = 0;
              let totalKcal = 0;
              selectedMeals.forEach(meal => {
                const base = getProteinBase(meal.protein);
                const f = factorFor(meal);
                const proteinAmt = base.unit === "egg" ? base.amount * f : servingsToLbs((portions[meal.id] !== undefined ? portions[meal.id] : defaultPortion));
                totalGrams += proteinAmt * proteinGramsPer(meal.protein);
                totalKcal += mealKcal(meal, f);
              });
              return (
                <div style={{ padding: "10px 14px", marginBottom: 16, textAlign: "center", fontSize: 12, color: "#2d6a4f", fontWeight: 700 }}>
                  Week total: ~{totalKcal.toLocaleString()} cal {"\u2022"} ~{Math.round(totalGrams).toLocaleString()}g protein {"\u2022"} {selectedMeals.length} meals
                </div>
              );
            })()}
            {selectedMeals.map(meal => {
              const base = getProteinBase(meal.protein);
              const defaultAmount = base.unit === "egg" ? base.amount : defaultPortion;
              const current = portions[meal.id] !== undefined ? portions[meal.id] : defaultAmount;
              const options = portionOptions(meal.protein);
              const proteinName = meal.protein.replace(/^[\d.]+\s*(lbs?|eggs?)\s*/i, "").trim();
              const unitLabel = base.unit === "egg" ? "" : "lbs";
              const isOverridden = portions[meal.id] !== undefined && base.unit !== "egg";
              return (
                <div key={meal.id} style={{ background: "white", borderRadius: 12, padding: 14, marginBottom: 10, borderLeft: isOverridden ? "4px solid #b45309" : "4px solid #2d6a4f", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 26 }}>
                      {meal.emoji}
                      {meal.tags.includes("quick") && <span style={{ fontSize: 14, marginLeft: 2 }}>{"\u26A1"}</span>}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.3 }}>{meal.name}</div>
                      <div style={{ fontSize: 12, color: "#666", marginTop: 2, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                        <span>{proteinEmoji(meal.protein)} {proteinName}</span>
                        {isOverridden && <span style={{ fontSize: 10, background: "#fff4e6", color: "#b45309", padding: "2px 6px", borderRadius: 8, fontWeight: 700 }}>custom</span>}
                      </div>
                    </div>
                    <select
                      value={current}
                      onChange={e => setPortion(meal.id, parseFloat(e.target.value))}
                      style={{ fontSize: 14, fontWeight: 700, padding: "10px 12px", border: isOverridden ? "2px solid #b45309" : "2px solid #2d6a4f", borderRadius: 8, background: "white", color: isOverridden ? "#b45309" : "#2d6a4f", cursor: "pointer", appearance: "auto" }}
                    >
                      {options.map(o => <option key={o} value={o}>{o} {base.unit === "egg" ? "eggs" : "servings"}</option>)}
                    </select>
                    <button
                      onClick={() => removeMealFromWeek(meal.id)}
                      style={{ background: "transparent", border: "none", color: "#b45309", fontSize: 20, cursor: "pointer", padding: "4px 6px", fontWeight: 700 }}
                      title="Remove this meal"
                    >{"\u00D7"}</button>
                  </div>
                  {(() => {
                    const f = factorFor(meal);
                    const servings = current; // for meats this IS servings; for eggs this is egg count
                    const displayServings = base.unit === "egg" ? Math.max(1, Math.round(current / 2)) : current;
                    const lbsRef = base.unit === "egg" ? null : servingsToLbs(current);
                    const totalKcal = mealKcal(meal, f);
                    const perServingKcal = Math.round(totalKcal / displayServings / 10) * 10;
                    const totalProtein = base.unit === "egg"
                      ? Math.round(current * proteinGramsPer(meal.protein))
                      : Math.round(lbsRef * proteinGramsPer(meal.protein));
                    const perServingProtein = Math.round(totalProtein / displayServings);
                    return (
                      <div style={{ marginTop: 10 }}>
                        {(() => {
                          const yld = mealYield(meal, f);
                          return yld ? (
                            <div style={{ fontSize: 13, color: "#2d6a4f", marginBottom: 4, textAlign: "center", fontWeight: 800 }}>{"\uD83C\uDF7D\uFE0F"} Makes ~{yld.count} {yld.label}</div>
                          ) : null;
                        })()}
                        {lbsRef !== null && (
                          <div style={{ fontSize: 11, color: "#888", marginBottom: 6, textAlign: "center", fontWeight: 600 }}>{"\u2248"} {lbsRef} lbs {proteinName}</div>
                        )}
                        <div style={{ padding: 10, background: "#f7f7f2", borderRadius: 8, display: "flex", justifyContent: "space-between", gap: 8, fontSize: 12 }}>
                          <div style={{ textAlign: "center", flex: 1 }}>
                            <div style={{ fontWeight: 800, color: "#2d6a4f", fontSize: 13 }}>~{perServingKcal}</div>
                            <div style={{ color: "#888", fontSize: 10, textTransform: "uppercase", letterSpacing: 0.3 }}>cal ea</div>
                          </div>
                          <div style={{ textAlign: "center", flex: 1, borderLeft: "1px solid #e0e0db" }}>
                            <div style={{ fontWeight: 800, color: "#2d6a4f", fontSize: 13 }}>~{perServingProtein}g</div>
                            <div style={{ color: "#888", fontSize: 10, textTransform: "uppercase", letterSpacing: 0.3 }}>protein ea</div>
                          </div>
                          <div style={{ textAlign: "center", flex: 1, borderLeft: "1px solid #e0e0db" }}>
                            <div style={{ fontWeight: 800, color: "#2d6a4f", fontSize: 13 }}>~${Math.round(mealCost(meal, f))}</div>
                            <div style={{ color: "#888", fontSize: 10, textTransform: "uppercase", letterSpacing: 0.3 }}>est cost</div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                  <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                    <button onClick={() => { setBrowseDetailAndPersist(meal.id); setBrowseOpenAndPersist(true); }} style={{ flex: 1, padding: "8px 12px", background: "transparent", border: "1px solid #ddd", color: "#555", borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>View recipe</button>
                    <button onClick={() => openCookMode(meal.id)} style={{ flex: 1, padding: "8px 12px", background: "#b45309", border: "none", color: "white", borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{"\uD83D\uDC68\u200D\uD83C\uDF73"} Cook</button>
                    {isOverridden && <button onClick={() => { const next = { ...R.current.portions }; delete next[meal.id]; R.current.portions = next; setPortions(next); persist(); }} style={{ flex: "none", padding: "8px 12px", background: "transparent", border: "1px solid #b45309", color: "#b45309", borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Reset</button>}
                  </div>
                </div>
              );
            })}
          </>
        )}

        {/* STEP 3 - PANTRY */}
        {step === 3 && (
          <>
            <div style={s.sectionTitle}>Tap anything you already have</div>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 14 }}>It'll be skipped on your shopping list.</div>
            {AISLE_ORDER.map(aisle => {
              const items = allIngredients[aisle];
              if (!items || items.length === 0) return null;
              return (
                <div key={aisle}>
                  <div style={s.aisleHeader}><span>{AISLE_EMOJI[aisle]}</span>{aisle}</div>
                  {items.sort((a,b) => a.item.localeCompare(b.item)).map(x => {
                    const have = pantry.includes(x.item);
                    return (
                      <div key={x.item} style={s.shopRow(have)} onClick={() => togglePantry(x.item)}>
                        <div style={s.checkbox(have)}>{have ? "\u2713" : ""}</div>
                        <div style={s.shopItem}>
                          <div style={{ fontWeight: 600 }}>{x.item}</div>
                          <div style={s.qty}>{combineQtys(x.qtys)}</div>
                        </div>
                        {x.mealCount > 1 && <span style={s.badge}>x{x.mealCount} meals</span>}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </>
        )}

        {/* STEP 4 - SHOPPING + RECIPES */}
        {step === 4 && viewMode === "shop" && (
          <>
            <div style={s.sectionTitle}>Shopping list</div>
            {(() => {
              const allItems = [
                ...Object.values(shoppingMap).filter(x => !x.optional && !pantry.includes(x.item)).map(x => x.item),
                ...customItems.map(x => "custom:" + x.id),
              ];
              const done = allItems.filter(k => checkedShop.includes(k)).length;
              const total = allItems.length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              const complete = total > 0 && done === total;
              return (
                <div style={{ marginBottom: 14, padding: 12, background: complete ? "#e9f5ef" : "white", border: complete ? "2px solid #2d6a4f" : "1px solid #eee", borderRadius: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: complete ? "#2d6a4f" : "#444" }}>
                      {complete ? "\uD83C\uDF89 All done!" : "Shopping progress"}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: "#2d6a4f" }}>{done}/{total}</span>
                  </div>
                  <div style={{ height: 6, background: "#eee", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ width: pct + "%", height: "100%", background: "#2d6a4f", transition: "width 0.3s" }}></div>
                  </div>
                </div>
              );
            })()}

            {/* Add custom item button - top */}
            {!showCustomAdd && (
              <button
                onClick={() => setShowCustomAdd(true)}
                style={{ ...s.btn("secondary"), width: "100%", flex: "none", marginBottom: 14, borderStyle: "dashed", padding: "12px 20px" }}
              >+ Add extras to your list</button>
            )}

            {showCustomAdd && (
              <div style={{ marginBottom: 14, padding: 14, background: "white", border: "2px solid #2d6a4f", borderRadius: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#2d6a4f", marginBottom: 8 }}>Add to your list</div>
                <div style={{ fontSize: 12, color: "#666", marginBottom: 10 }}>One per line, or separate with commas</div>
                <textarea
                  value={customInput}
                  onChange={e => setCustomInput(e.target.value)}
                  placeholder={"Paper towels\nMilk\nDish soap"}
                  rows={4}
                  autoFocus
                  style={{ width: "100%", padding: 10, fontSize: 14, border: "1px solid #ddd", borderRadius: 8, boxSizing: "border-box", fontFamily: "inherit", resize: "vertical" }}
                />
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button
                    onClick={() => { setShowCustomAdd(false); setCustomInput(""); }}
                    style={{ ...s.btn("ghost"), flex: 1 }}
                  >Cancel</button>
                  <button
                    onClick={() => { addCustomItem(customInput); setCustomInput(""); setShowCustomAdd(false); }}
                    disabled={!customInput.trim()}
                    style={{ ...s.btn("primary"), flex: 1, opacity: customInput.trim() ? 1 : 0.5 }}
                  >Add</button>
                </div>
              </div>
            )}

            {/* Group toggle */}
            <div style={{ display: "flex", gap: 0, marginBottom: 12, background: "#eee", borderRadius: 8, padding: 3 }}>
              <button
                onClick={() => setShopGroupBy("aisle")}
                style={{ flex: 1, padding: "8px 10px", background: shopGroupBy === "aisle" ? "white" : "transparent", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 700, color: shopGroupBy === "aisle" ? "#2d6a4f" : "#888", cursor: "pointer", boxShadow: shopGroupBy === "aisle" ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}
              >By aisle</button>
              <button
                onClick={() => setShopGroupBy("meal")}
                style={{ flex: 1, padding: "8px 10px", background: shopGroupBy === "meal" ? "white" : "transparent", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 700, color: shopGroupBy === "meal" ? "#2d6a4f" : "#888", cursor: "pointer", boxShadow: shopGroupBy === "meal" ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}
              >By meal</button>
            </div>

            {/* Filter toggles */}
            <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
              <button
                onClick={() => setHideChecked(!hideChecked)}
                style={{ flex: 1, padding: "9px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", border: hideChecked ? "2px solid #2d6a4f" : "1px solid #ddd", background: hideChecked ? "#e9f5ef" : "white", color: hideChecked ? "#2d6a4f" : "#666" }}
              >{hideChecked ? "\u2713 " : ""}Hide checked</button>
              <button
                onClick={() => setSkipStaples(!skipStaples)}
                style={{ flex: 1, padding: "9px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer", border: skipStaples ? "2px solid #2d6a4f" : "1px solid #ddd", background: skipStaples ? "#e9f5ef" : "white", color: skipStaples ? "#2d6a4f" : "#666" }}
              >{skipStaples ? "\u2713 " : ""}Skip staples</button>
            </div>

            {/* Unsorted extras (couldn't guess aisle) - show in My Extras */}
            {shopGroupBy === "aisle" && (() => {
              const unsorted = customItems.filter(x => { const a = x.aisle || guessAisle(x.text); return !a || !AISLE_ORDER.includes(a); });
              if (unsorted.length === 0) return null;
              return (
                <div>
                  <div style={s.aisleHeader}><span>{"\u2728"}</span>My Extras</div>
                  {[...unsorted].sort((a, b) => checkedShop.includes("custom:" + a.id) - checkedShop.includes("custom:" + b.id)).map(x => {
                    const key = "custom:" + x.id;
                    const done = checkedShop.includes(key);
                    return (
                      <div key={x.id} style={s.shopRow(done)} onClick={() => toggleShop(key)}>
                        <div style={s.checkbox(done)}>{done ? "\u2713" : ""}</div>
                        <div style={s.shopItem}>
                          <div style={{ fontWeight: 600 }}>{x.text}</div>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); removeCustomItem(x.id); }}
                          style={{ background: "transparent", border: "none", color: "#b45309", fontSize: 20, cursor: "pointer", padding: "4px 10px", fontWeight: 700, minWidth: 36 }}
                          title="Remove"
                        >{"\u00D7"}</button>
                      </div>
                    );
                  })}
                </div>
              );
            })()}

            {/* Recipe-driven aisles + auto-sorted extras - BY AISLE */}
            {shopGroupBy === "aisle" && AISLE_ORDER.map(aisle => {
              const STAPLES = ["salt","pepper","olive oil","vegetable oil","sesame oil","garlic powder","flour","sugar","butter","soy sauce","ketchup","mustard"];
              const isStaple = (name) => STAPLES.some(st => name.toLowerCase().includes(st));
              const items = (byAisle[aisle] || []).filter(x => !x.optional)
                .filter(x => !hideChecked || !checkedShop.includes(x.item))
                .filter(x => !skipStaples || !isStaple(x.item));
              const aisleExtras = customItems.filter(x => (x.aisle || guessAisle(x.text)) === aisle)
                .filter(x => !hideChecked || !checkedShop.includes("custom:" + x.id));
              if (items.length === 0 && aisleExtras.length === 0) return null;
              return (
                <div key={aisle}>
                  <div style={s.aisleHeader}><span>{AISLE_EMOJI[aisle]}</span>{aisle}</div>
                  {/* Still-needed items first, checked items sink to the bottom of the aisle */}
                  {[...items].sort((a,b) => (checkedShop.includes(a.item) - checkedShop.includes(b.item)) || a.item.localeCompare(b.item)).filter(x => !checkedShop.includes(x.item)).map(x => {
                    const done = checkedShop.includes(x.item);
                    return (
                      <div key={x.item} style={s.shopRow(done)} onClick={() => toggleShop(x.item)}>
                        <div style={s.checkbox(done)}>{done ? "\u2713" : ""}</div>
                        <div style={s.shopItem}>
                          <div style={{ fontWeight: 600 }}>{x.item}</div>
                          <div style={s.qty}>{combineQtys(x.qtys)}</div>
                        </div>
                        {x.mealCount > 1 && <span style={s.badge}>x{x.mealCount} meals</span>}
                      </div>
                    );
                  })}
                  {[...aisleExtras.filter(x => !checkedShop.includes("custom:" + x.id)),
                    ...[...items].sort((a,b) => a.item.localeCompare(b.item)).filter(x => checkedShop.includes(x.item)).map(x => ({ __item: x })),
                    ...aisleExtras.filter(x => checkedShop.includes("custom:" + x.id))].map(x => {
                    if (x.__item) {
                      const it = x.__item;
                      return (
                        <div key={it.item} style={s.shopRow(true)} onClick={() => toggleShop(it.item)}>
                          <div style={s.checkbox(true)}>{"\u2713"}</div>
                          <div style={s.shopItem}>
                            <div style={{ fontWeight: 600 }}>{it.item}</div>
                            <div style={s.qty}>{combineQtys(it.qtys)}</div>
                          </div>
                          {it.mealCount > 1 && <span style={s.badge}>x{it.mealCount} meals</span>}
                        </div>
                      );
                    }
                    const key = "custom:" + x.id;
                    const done = checkedShop.includes(key);
                    return (
                      <div key={x.id} style={s.shopRow(done)} onClick={() => toggleShop(key)}>
                        <div style={s.checkbox(done)}>{done ? "\u2713" : ""}</div>
                        <div style={s.shopItem}>
                          <div style={{ fontWeight: 600 }}>{x.text}</div>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); removeCustomItem(x.id); }}
                          style={{ background: "transparent", border: "none", color: "#b45309", fontSize: 20, cursor: "pointer", padding: "4px 10px", fontWeight: 700, minWidth: 36 }}
                          title="Remove"
                        >{"\u00D7"}</button>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* BY MEAL view */}
            {shopGroupBy === "meal" && selectedMeals.filter(m => !haveAllForMeals.includes(m.id)).map(meal => {
              const factor = factorFor(meal);
              const items = meal.ingredients.filter(ing => !ing.optional && !pantry.includes(ing.item));
              if (items.length === 0) return null;
              return (
                <div key={meal.id}>
                  <div style={s.aisleHeader}><span>{meal.emoji}</span>{meal.name}</div>
                  {[...items].sort((a, b) => checkedShop.includes("meal:" + meal.id + ":" + a.item) - checkedShop.includes("meal:" + meal.id + ":" + b.item)).map(ing => {
                    const itemKey = "meal:" + meal.id + ":" + ing.item;
                    const done = checkedShop.includes(itemKey);
                    const scaledQty = scaleQty(ing.qty, factor, ing.item);
                    return (
                      <div key={itemKey} style={s.shopRow(done)} onClick={() => toggleShop(itemKey)}>
                        <div style={s.checkbox(done)}>{done ? "\u2713" : ""}</div>
                        <div style={s.shopItem}>
                          <div style={{ fontWeight: 600 }}>{ing.item}</div>
                          <div style={s.qty}>{scaledQty}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* My Extras in by-meal view (all custom items grouped) */}
            {shopGroupBy === "meal" && customItems.length > 0 && (
              <div>
                <div style={s.aisleHeader}><span>{"\u2728"}</span>My Extras</div>
                {[...customItems].sort((a, b) => checkedShop.includes("custom:" + a.id) - checkedShop.includes("custom:" + b.id)).map(x => {
                  const key = "custom:" + x.id;
                  const done = checkedShop.includes(key);
                  return (
                    <div key={x.id} style={s.shopRow(done)} onClick={() => toggleShop(key)}>
                      <div style={s.checkbox(done)}>{done ? "\u2713" : ""}</div>
                      <div style={s.shopItem}>
                        <div style={{ fontWeight: 600 }}>{x.text}</div>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); removeCustomItem(x.id); }}
                        style={{ background: "transparent", border: "none", color: "#b45309", fontSize: 20, cursor: "pointer", padding: "4px 10px", fontWeight: 700, minWidth: 36 }}
                        title="Remove"
                      >{"\u00D7"}</button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Optional alternatives - shown if any meal has optional ingredients */}
            {(() => {
              const allOptional = Object.values(shoppingMap).filter(x => x.optional && !pantry.includes(x.item));
              if (allOptional.length === 0) return null;
              return (
                <div>
                  <div style={{ ...s.aisleHeader, color: "#888", borderColor: "#ddd" }}>
                    <span>{"\u2728"}</span>Optional alternatives
                  </div>
                  <div style={{ fontSize: 11, color: "#888", padding: "0 14px 8px", lineHeight: 1.4 }}>
                    Only needed if you skip the seasoning packets above. Default recipes use packets.
                  </div>
                  {allOptional.sort((a,b) => a.item.localeCompare(b.item)).map(x => {
                    const done = checkedShop.includes(x.item);
                    return (
                      <div key={x.item} style={{ ...s.shopRow(done), opacity: 0.7 }} onClick={() => toggleShop(x.item)}>
                        <div style={s.checkbox(done)}>{done ? "\u2713" : ""}</div>
                        <div style={s.shopItem}>
                          <div style={{ fontWeight: 600 }}>{x.item}</div>
                          <div style={s.qty}>{combineQtys(x.qtys)}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </>
        )}

        {step === 4 && (
          <button
            onClick={shareWeek}
            style={{ ...s.btn("primary"), width: "100%", flex: "none", marginTop: 30, marginBottom: 6, padding: "14px 20px" }}
          >{"\uD83D\uDD17"} Share this week</button>
        )}
        {step === 4 && (
          <div style={{ fontSize: 11, color: "#888", textAlign: "center", marginBottom: 4 }}>Sends a link that opens these meals, servings and list on another phone. Using the Home Screen app? Paste the link into {"\u2601"} Sync.</div>
        )}
        {step === 4 && viewMode === "shop" && (
          <button
            onClick={() => setConfirmNew(true)}
            style={{ ...s.btn("ghost"), width: "100%", flex: "none", marginTop: 18, marginBottom: 8, padding: "14px 20px", borderColor: "#b45309", color: "#b45309" }}
          >{"\uD83D\uDD04"} Start New Week</button>
        )}
        {step === 4 && viewMode === "shop" && (
          <div style={{ fontSize: 11, color: "#888", textAlign: "center", marginBottom: 8 }}>Done shopping? Reset and pick next week's meals.</div>
        )}

        {step === 4 && viewMode === "recipes" && (
          <>
            <div style={s.sectionTitle}>Your recipes</div>
            <div style={{ fontSize: 12, color: "#888", marginBottom: 12 }}>Reorder using the arrows to plan your cooking order.</div>
            {selectedMeals.map((meal, idx) => {
              const open = openRecipe === meal.id;
              const isFirst = idx === 0;
              const isLast = idx === selectedMeals.length - 1;
              return (
                <div key={meal.id} style={s.recipeCard}>
                  <div style={s.recipeHead} onClick={() => setOpenRecipeAndPersist(open ? null : meal.id)}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }} onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => moveSelectedMeal(meal.id, "up")}
                        disabled={isFirst}
                        style={{ background: "transparent", border: "none", padding: "2px 6px", fontSize: 14, cursor: isFirst ? "not-allowed" : "pointer", opacity: isFirst ? 0.25 : 1, color: "#2d6a4f" }}
                        title="Move up"
                      >{"\u25B2"}</button>
                      <button
                        onClick={() => moveSelectedMeal(meal.id, "down")}
                        disabled={isLast}
                        style={{ background: "transparent", border: "none", padding: "2px 6px", fontSize: 14, cursor: isLast ? "not-allowed" : "pointer", opacity: isLast ? 0.25 : 1, color: "#2d6a4f" }}
                        title="Move down"
                      >{"\u25BC"}</button>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 800, color: "#2d6a4f", minWidth: 18 }}>{idx + 1}</span>
                    <span style={{ fontSize: 24 }}>
                      {meal.emoji}
                      {meal.tags.includes("quick") && <span style={{ fontSize: 16, marginLeft: 2 }}>{"\u26A1"}</span>}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{meal.name}</div>
                      <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{(() => {
                        const est = estimateTotalMinutes(meal, factorFor(meal));
                        if (isCrock(meal)) return <>{E.clock} {timeLabel(meal, est.extra >= 5 ? est.total : 0)}</>;
                        if (est.extra >= 5) return <>{E.clock} ~{est.total} min <span style={{ color: "#b45309" }}>(big batch)</span></>;
                        return <>{E.clock} {meal.time}</>;
                      })()}</div>
                    </div>
                    <div style={{ fontSize: 20, color: "#888" }}>{open ? "\u2212" : "+"}</div>
                  </div>
                  {open && (
                    <div style={s.recipeBody}>
                      <button
                        onClick={(e) => { e.stopPropagation(); openCookMode(meal.id); }}
                        style={{ ...s.btn("amber"), width: "100%", flex: "none", marginTop: 12, marginBottom: 4 }}
                      >{"\uD83D\uDC68\u200D\uD83C\uDF73"} Start Cook Mode</button>
                      {(() => {
                        const hits = omitFoods.filter(f => (meal.name + " " + meal.ingredients.map(i=>i.item).join(" ")).toLowerCase().includes(f.toLowerCase()));
                        if (!hits.length) return null;
                        return <div style={{ marginTop: 12, padding: "8px 12px", background: "#fdf3e7", border: "1px solid #f0d9b8", borderRadius: 8, fontSize: 12, color: "#b45309", fontWeight: 700 }}>{"\u270B"} Leave out: {hits.join(", ")}</div>;
                      })()}
                      {isCrock(meal) && factorFor(meal) > 1.2 && (
                  <div style={{ marginTop: 12, padding: "8px 12px", background: "#fff4e6", border: "1px solid #f4c77e", borderRadius: 8, fontSize: 12, color: "#b45309", fontWeight: 600 }}>{"\uD83C\uDF72"} Big batch: a 6-qt crockpot fits about 8 servings. Use a 7-8 qt or split between two cookers.</div>
                )}
                {meal.kid && (
                  <div style={{ marginTop: 12, padding: "8px 12px", background: "#fdf0f6", border: "1px solid #f3c4dc", borderRadius: 8, fontSize: 12, color: "#9d2c64", lineHeight: 1.45 }}><b>{"\uD83C\uDF89"} Make it fun:</b> {meal.kid}</div>
                )}
                {meal.freeze && (
                  <div style={{ marginTop: 12, padding: "8px 12px", background: "#eef6fc", border: "1px solid #b6d7ef", borderRadius: 8, fontSize: 12, color: "#1f5f8b", lineHeight: 1.45 }}><b>{"\u2744\uFE0F"} Freezer:</b> {meal.freeze}</div>
                )}
                {meal.quick && (
                        <div style={{ marginTop: 12, padding: "8px 12px", background: "#fff8e6", border: "1px solid #f5e3ad", borderRadius: 8, fontSize: 12, color: "#8a6d1a", fontWeight: 600 }}>{"\u23F1\uFE0F"} {meal.quick}</div>
                      )}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, marginBottom: 6 }}>
                        <div style={{ fontSize: 13, fontWeight: 800, color: "#2d6a4f" }}>INGREDIENTS</div>
                        {(cookIngredientsChecked[meal.id] || []).length > 0 && (
                          <button
                            onClick={() => setCookIngredientsChecked(prev => ({ ...prev, [meal.id]: [] }))}
                            style={{ fontSize: 11, background: "transparent", border: "none", color: "#888", cursor: "pointer", textDecoration: "underline" }}
                          >Reset</button>
                        )}
                      </div>
                      {meal.ingredients.map((ing, i) => {
                        const checked = (cookIngredientsChecked[meal.id] || []).includes(ing.item);
                        return (
                          <div
                            key={i}
                            onClick={() => toggleCookIngredient(meal.id, ing.item)}
                            style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", cursor: "pointer", opacity: checked ? 0.45 : 1 }}
                          >
                            <div style={{ width: 18, height: 18, border: checked ? "2px solid #2d6a4f" : "2px solid #c8c8c0", borderRadius: 4, background: checked ? "#2d6a4f" : "transparent", color: "white", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontWeight: 700 }}>{checked ? "\u2713" : ""}</div>
                            <div style={{ fontSize: 13, color: "#333", textDecoration: checked ? "line-through" : "none" }}>{scaleQty(ing.qty, factorFor(meal), ing.item)} {ing.item}{ing.optional ? <span style={{ color: "#b45309", fontSize: 11, marginLeft: 6, fontStyle: "italic" }}>(optional)</span> : null}</div>
                          </div>
                        );
                      })}
                      <div style={{ fontSize: 13, fontWeight: 800, color: "#b45309", marginTop: 14, marginBottom: 6 }}>STEPS</div>
                      {buildStepAmounts(meal, factorFor(meal)).map((st, i) => (
                        <div key={i} style={s.stepRow}>
                          <div style={s.stepNum}>{i + 1}</div>
                          <div>{st.segs.map((g, k) => g.b ? <b key={k} style={{ color: "#2d6a4f" }}>{g.t}</b> : <span key={k}>{g.t}</span>)}</div>
                        </div>
                      ))}
                      {babyMode && (
                        <div style={s.babyBox}>
                          <div style={s.babyTitle}>{E.baby} For baby</div>
                          <div style={s.babyText}>{meal.baby}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}
      </div>

      {/* STICKY BOTTOM */}
      <div style={s.stickyBar}>
        {step === 1 && !locked && (
          <>
            <button style={s.btn("secondary")} onClick={shuffle}>{E.shuffle} Shuffle</button>
            <button style={{ ...s.btn("primary"), opacity: selected.length === 0 ? 0.4 : 1, cursor: selected.length === 0 ? "not-allowed" : "pointer" }} onClick={saveSelections} disabled={selected.length === 0}>Save {selected.length} meal{selected.length === 1 ? "" : "s"} {E.arrR}</button>
          </>
        )}
        {step === 1 && locked && (
          <>
            <button style={s.btn("secondary")} onClick={unlock}>Edit</button>
            <button style={s.btn("ghost")} onClick={() => setConfirmNew(true)}>New Week</button>
            <button style={s.btn("primary")} onClick={() => goToStep(2)}>Next {E.arrR}</button>
          </>
        )}
        {step === 2 && (
          <>
            <button style={s.btn("secondary")} onClick={() => goToStep(1)}>{E.arrL} Back</button>
            <button style={s.btn("primary")} onClick={() => goToStep(3)}>Next {E.arrR}</button>
          </>
        )}
        {step === 3 && (
          <>
            <button style={s.btn("secondary")} onClick={() => goToStep(2)}>{E.arrL} Back</button>
            <button style={s.btn("primary")} onClick={() => goToStep(4)}>Next {E.arrR}</button>
          </>
        )}
        {step === 4 && (
          <>
            <button style={s.btn("secondary")} onClick={() => goToStep(3)}>{E.arrL} Back</button>
            <button style={s.btn(viewMode === "shop" ? "primary" : "secondary")} onClick={() => setViewModeAndPersist("shop")}>{E.list} List</button>
            <button style={s.btn(viewMode === "recipes" ? "amber" : "secondary")} onClick={() => setViewModeAndPersist("recipes")}>{E.chef} Recipes</button>
          </>
        )}
      </div>

      {/* SYNC MODAL */}
      {showImport && (
        <div style={s.modal} onClick={() => { setShowImport(false); setImportText(""); }}>
          <div style={s.modalBox} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 6 }}>Backup & Restore</div>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 16, lineHeight: 1.4 }}>Copy your backup code and paste it into Google Drive, Notes, or anywhere safe. Paste it back here to restore.</div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, background: "#f4f1ea", borderRadius: 10, padding: "10px 12px", marginBottom: 14 }}>
              <div style={{ fontSize: 13, lineHeight: 1.35 }}>
                <b>{"\u2600\uFE0F"} Keep screen awake</b>
                <div style={{ fontSize: 11, color: "#666" }}>{"wakeLock" in navigator ? "Screen stays on while this app is open. Turn off to save battery." : "Not supported on this browser (needs iOS 16.4+, or 18.4+ for the Home Screen app)."}</div>
              </div>
              <button onClick={() => setKeepAwakeValue(!keepAwake)} aria-label="Keep screen awake"
                style={{ minWidth: 60, padding: "6px 12px", borderRadius: 999, border: "none", fontWeight: 800, fontSize: 13, cursor: "pointer", background: keepAwake ? "#2d6a4f" : "#ccc", color: "white" }}
              >{keepAwake ? "ON" : "OFF"}</button>
            </div>

            <div style={{ background: "#e9f5ef", borderRadius: 10, padding: 14, marginBottom: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#2d6a4f", marginBottom: 10 }}>{E.arrDn} BACKUP</div>
              <button style={{ ...s.btn("primary"), width: "100%", flex: "none", marginBottom: 8 }} onClick={copyBackup}>Copy Backup Code</button>
              <div style={{ fontSize: 11, color: "#555", marginBottom: 6, lineHeight: 1.3 }}>Or long-press this text to copy manually:</div>
              <textarea
                readOnly
                value={generateBackupText()}
                onClick={e => e.target.select()}
                style={{ width: "100%", height: 70, fontSize: 11, fontFamily: "monospace", padding: 8, border: "1px solid #cde5d5", borderRadius: 8, background: "white", resize: "none", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ background: "#fff4e6", borderRadius: 10, padding: 14, marginBottom: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#b45309", marginBottom: 10 }}>{E.arrUp} RESTORE</div>
              <div style={{ fontSize: 12, color: "#333", marginBottom: 8, lineHeight: 1.4 }}>Paste your backup code or a shared week link:</div>
              <textarea
                value={importText}
                onChange={e => setImportText(e.target.value)}
                placeholder='Paste code here...'
                style={{ width: "100%", height: 70, fontSize: 11, fontFamily: "monospace", padding: 8, border: "1px solid #f4c77e", borderRadius: 8, background: "white", resize: "none", boxSizing: "border-box", marginBottom: 10 }}
              />
              <button style={{ ...s.btn("amber"), width: "100%", flex: "none" }} onClick={restoreFromText}>Restore</button>
            </div>

            <button
              onClick={() => { setShowImport(false); setImportText(""); setConfirmReset(true); }}
              style={{ ...s.btn("secondary"), width: "100%", flex: "none", marginBottom: 10, textAlign: "left", padding: "14px 16px" }}
            >
              <div style={{ fontSize: 14, fontWeight: 800 }}>Reset This Week</div>
              <div style={{ fontSize: 11, fontWeight: 500, color: "#666", marginTop: 2 }}>Clears pantry & shopping checkmarks. Keeps your meal picks.</div>
            </button>

            <button style={{ ...s.btn("ghost"), width: "100%", flex: "none" }} onClick={() => { setShowImport(false); setImportText(""); }}>Close</button>
          </div>
        </div>
      )}

      {/* PLAN MY WEEK MODAL */}
      {pendingShare && (
        <div style={s.modal}>
          <div style={{ ...s.modalBox, maxHeight: "85vh", overflowY: "auto" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Load shared week?</div>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 12 }}>
              {pendingShare.selected.length || pendingShare.week.length} meals {"\u00B7"} {pendingShare.defaultPortion} servings
            </div>
            <div style={{ background: "#f4f1ea", borderRadius: 10, padding: "10px 12px", marginBottom: 12 }}>
              {(pendingShare.selected.length ? pendingShare.selected : pendingShare.week).map(id => {
                const m = MEALS.find(x => x.id === id);
                return m ? <div key={id} style={{ fontSize: 13, padding: "3px 0" }}>{m.emoji} {m.name}</div> : null;
              })}
            </div>
            <div style={{ fontSize: 12, color: "#8a6d1a", background: "#fff8e6", border: "1px solid #f5e3ad", borderRadius: 8, padding: "8px 10px", marginBottom: 14 }}>
              This replaces the week on this phone (meals, servings and shopping list checkmarks). Your avoid list and filters stay the same. You can undo right after.
            </div>
            <button style={{ ...s.btn("primary"), width: "100%", flex: "none", marginBottom: 8 }} onClick={acceptSharedWeek}>Load this week</button>
            <button style={{ ...s.btn("ghost"), width: "100%", flex: "none" }} onClick={() => { setPendingShare(null); clearShareHash(); }}>Cancel</button>
          </div>
        </div>
      )}

      {filtersOpen && (
        <div style={s.modal} onClick={() => setFiltersOpen(false)}>
          <div style={{ ...s.modalBox, maxHeight: "85vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Filters</div>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 12 }}>Shuffle, Swap and Plan my week only pick meals that match. Pick in one row = either. Different rows = both.</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", background: "#f4f1ea", borderRadius: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 14, fontWeight: 700 }}>Use filters</span>
              <button onClick={() => updateMealFilters({ ...mealFilters, on: !mealFilters.on })}
                aria-label="Use filters"
                style={{ minWidth: 64, padding: "6px 12px", borderRadius: 999, border: "none", fontWeight: 800, fontSize: 13, cursor: "pointer", background: mealFilters.on ? "#2d6a4f" : "#ccc", color: "white" }}
              >{mealFilters.on ? "ON" : "OFF"}</button>
            </div>
            <div style={{ opacity: mealFilters.on ? 1 : 0.45 }}>
              {MEAL_FILTER_GROUPS.map(g => (
                <div key={g.key} style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#555", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{g.label}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {g.opts.filter(([o]) => MEALS.some(m => mealMatchesOpt(m, g.key, o))).map(([o, label]) => {
                      const key = g.key + ":" + o;
                      const on = mealFilters.picks.includes(key);
                      return (
                        <button key={key} onClick={() => toggleFilterPick(key)}
                          style={{ padding: "7px 12px", borderRadius: 999, fontSize: 13, fontWeight: 700, cursor: "pointer", border: on ? "2px solid #2d6a4f" : "1px solid #ccc", background: on ? "#2d6a4f" : "white", color: on ? "white" : "#333" }}
                        >{label}</button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            {(() => {
              const n = matchingMealCount(mealFilters);
              const active = filtersActive(mealFilters);
              return (
                <div style={{ fontSize: 13, fontWeight: 700, margin: "4px 0 12px", color: active && n < 10 ? "#b45309" : "#2d6a4f" }}>
                  {active ? `${n} meals match` : `All ${n} meals`}{active && n < 10 ? " \u2014 fewer than 10, so some weeks will be short" : ""}
                </div>
              );
            })()}
            <button style={{ ...s.btn("primary"), width: "100%", flex: "none", marginBottom: 8 }} onClick={applyFiltersNow}>{locked ? "Done" : "Shuffle with these filters"}</button>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...s.btn("ghost"), flex: 1 }} onClick={() => updateMealFilters({ on: true, picks: [] })}>Clear all</button>
              <button style={{ ...s.btn("ghost"), flex: 1 }} onClick={() => setFiltersOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {planOpen && (
        <div style={s.modal} onClick={() => setPlanOpen(false)}>
          <div style={s.modalBox} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>How many meals?</div>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 16 }}>We'll pick a balanced week and set it up for you.</div>
            {[7, 5, 10].map(n => (
              <button key={n} onClick={() => planMyWeek(n)}
                style={{ ...s.btn(n === 7 ? "primary" : "secondary"), width: "100%", flex: "none", marginBottom: 10, padding: "16px 18px", fontSize: 16 }}
              >{n} meals{n === 7 ? " \u2b50" : ""}</button>
            ))}
            <button style={{ ...s.btn("ghost"), width: "100%", flex: "none" }} onClick={() => setPlanOpen(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* AVOID FOODS MODAL */}
      {avoidOpen && (
        <div style={s.modal} onClick={() => setAvoidOpen(false)}>
          <div style={{ ...s.modalBox, maxHeight: "85vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Foods to avoid</div>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 16 }}>Two ways to avoid a food, depending on how much you dislike it.</div>

            {/* Exclude section */}
            <div style={{ fontSize: 14, fontWeight: 800, color: "#b4231f", marginBottom: 4 }}>{"\uD83D\uDEAB"} Never show these meals</div>
            <div style={{ fontSize: 12, color: "#888", marginBottom: 10 }}>Any meal containing these is hidden completely. Use for foods you truly won't eat.</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
              {["fish","shrimp","seafood","mushroom","spinach","beans","olives","raisins","peppers","cabbage","zucchini","tomato","cilantro","peanuts","spicy","pork","cheese"].map(food => {
                const on = excludeFoods.includes(food);
                return (
                  <button key={food} onClick={() => toggleExcludeFood(food)}
                    style={{ padding: "7px 12px", borderRadius: 16, fontSize: 13, fontWeight: 700, cursor: "pointer", border: on ? "2px solid #b4231f" : "1px solid #ddd", background: on ? "#fbeaea" : "white", color: on ? "#b4231f" : "#555" }}>
                    {on ? "\u2715 " : ""}{food}
                  </button>
                );
              })}
            </div>

            {/* Omit section */}
            <div style={{ fontSize: 14, fontWeight: 800, color: "#b45309", marginBottom: 4 }}>{"\u270B"} Just leave these out</div>
            <div style={{ fontSize: 12, color: "#888", marginBottom: 10 }}>Meals still show, but recipes will remind you to skip these. Use for easy-to-omit items.</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
              {["onions","cilantro","mushrooms","olives","peppers","spicy","raisins","garlic","tomato"].map(food => {
                const on = omitFoods.includes(food);
                return (
                  <button key={food} onClick={() => toggleOmitFood(food)}
                    style={{ padding: "7px 12px", borderRadius: 16, fontSize: 13, fontWeight: 700, cursor: "pointer", border: on ? "2px solid #b45309" : "1px solid #ddd", background: on ? "#fdf3e7" : "white", color: on ? "#b45309" : "#555" }}>
                    {on ? "\u2713 " : ""}{food}
                  </button>
                );
              })}
            </div>

            {(excludeFoods.length > 0 || omitFoods.length > 0) && (
              <div style={{ fontSize: 12, color: "#666", background: "#f7f7f2", borderRadius: 8, padding: 10, marginBottom: 14 }}>
                {excludeFoods.length > 0 && <div>Hiding meals with: {excludeFoods.join(", ")}</div>}
                {omitFoods.length > 0 && <div style={{ marginTop: excludeFoods.length ? 4 : 0 }}>Leaving out: {omitFoods.join(", ")}</div>}
              </div>
            )}

            <button style={{ ...s.btn("primary"), width: "100%", flex: "none" }} onClick={() => setAvoidOpen(false)}>Done</button>
          </div>
        </div>
      )}

      {/* CONFIRM RESET */}
      {confirmReset && (
        <div style={s.modal} onClick={() => setConfirmReset(false)}>
          <div style={s.modalBox} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Reset this week?</div>
            <div style={{ fontSize: 14, color: "#555", marginBottom: 18, lineHeight: 1.4 }}>This clears your pantry and shopping checkmarks. Your meal picks stay.</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={s.btn("ghost")} onClick={() => setConfirmReset(false)}>Cancel</button>
              <button style={s.btn("primary")} onClick={resetWeek}>Yes, reset</button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRM NEW WEEK */}
      {confirmNew && (
        <div style={s.modal} onClick={() => setConfirmNew(false)}>
          <div style={s.modalBox} onClick={e => e.stopPropagation()}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Start new week?</div>
            <div style={{ fontSize: 14, color: "#555", marginBottom: 18, lineHeight: 1.4 }}>This clears your picks, pantry, and shopping checkmarks. Save a backup first if you want to keep this week.</div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={s.btn("ghost")} onClick={() => setConfirmNew(false)}>Cancel</button>
              <button style={s.btn("primary")} onClick={startNewWeek}>Yes, new week</button>
            </div>
          </div>
        </div>
      )}

      {/* BROWSE ALL MEALS */}
      {browseOpen && (
        <div style={{ position: "fixed", inset: 0, background: "#FAFAF7", zIndex: 150, overflow: "auto", paddingBottom: 40 }}>
          <div style={{ ...s.header, position: "sticky", top: 0, zIndex: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => { setBrowseOpenAndPersist(false); setBrowseDetailAndPersist(null); setBrowseSearch(""); setCameFromFinder(false); }} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.35)", color: "white", padding: "8px 12px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{E.arrL} Back</button>
              <h2 style={{ ...s.headerTitle, fontSize: 22 }}>Browse Meals</h2>
            </div>
          </div>

          {/* Detail view */}
          {browseDetail !== null && (() => {
            const meal = MEALS.find(m => m.id === browseDetail);
            if (!meal) return null;
            const alreadyAdded = selected.includes(meal.id);
            const base = getProteinBase(meal.protein);
            const defaultAmount = base.unit === "egg" ? base.amount : defaultPortion;
            const currentPortion = portions[meal.id] !== undefined ? portions[meal.id] : defaultAmount;
            const portionOpts = portionOptions(meal.protein);
            const unitLabel = base.unit === "egg" ? "" : "lbs";
            const factor = factorFor(meal);

            // Similar meals: same protein + cat, or same cuisine (exclude self)
            const meta = MEAL_META[meal.id];
            const cuisine = meal.tags.find(t => ["italian","mexican","chinese","japanese","korean","thai","indian","greek","french","middle-eastern","cajun"].includes(t));
            const similar = MEALS
              .filter(m => m.id !== meal.id)
              .map(m => {
                const mMeta = MEAL_META[m.id];
                let score = 0;
                if (mMeta.protein === meta.protein) score += 2;
                if (mMeta.cat === meta.cat) score += 2;
                if (mMeta.carb === meta.carb) score += 1;
                if (cuisine && m.tags.includes(cuisine)) score += 3;
                return { m, score };
              })
              .filter(x => x.score >= 3)
              .sort((a,b) => b.score - a.score)
              .slice(0, 3)
              .map(x => x.m);

            return (
              <div style={{ padding: 16 }}>
                {/* Top nav: Back + Share */}
                <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
                  <button onClick={() => {
                    if (cameFromFinder) {
                      setBrowseDetailAndPersist(null);
                      setBrowseOpenAndPersist(false);
                      setFinderOpen(true);
                      setCameFromFinder(false);
                    } else {
                      setBrowseDetailAndPersist(null);
                    }
                  }} style={{ ...s.btn("secondary"), flex: 1 }}>{E.arrL} {cameFromFinder ? "Finder" : "List"}</button>
                  <button onClick={() => shareMeal(meal)} style={{ ...s.btn("secondary"), flex: "none", padding: "14px 18px" }} title="Share recipe">{"\uD83D\uDCE4"} Share</button>
                </div>

                {/* Header */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <span style={{ fontSize: 32 }}>
                    {meal.emoji}
                    {meal.tags.includes("quick") && <span style={{ fontSize: 20, marginLeft: 2 }}>{"\u26A1"}</span>}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700 }}>{meal.name}</div>
                    <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{E.clock} {timeLabel(meal)}  {proteinEmoji(meal.protein)} {meal.protein.replace(/^[\d.]+\s*(lbs?|eggs?)\s*/i, "")}</div>
                    {(() => {
                      const est = estimateTotalMinutes(meal, factor);
                      if (est.prep >= 8) return <div style={{ fontSize: 11, color: "#8a6d1a", marginTop: 3 }}>{"\uD83D\uDD2A"} ~{est.prep} min chopping/prep{est.extra >= 5 ? " at this batch size" : ""}{est.extra >= 5 ? ` \u2022 ~${est.total} min total` : ""}</div>;
                      return null;
                    })()}
                  </div>
                </div>
                <div style={s.tags}>{meal.tags.map(t => <span key={t} style={s.tag}>{t === "sheetpan" ? "sheet pan" : t === "kids" ? "kid favorite" : t}</span>)}</div>

                {/* Portion selector */}
                <div style={{ marginTop: 16, padding: 12, background: "#e9f5ef", borderRadius: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <div style={{ flex: 1, fontSize: 13, fontWeight: 700, color: "#2d6a4f" }}>Portion size</div>
                    <select
                      value={currentPortion}
                      onChange={e => setPortion(meal.id, parseFloat(e.target.value))}
                      style={{ fontSize: 14, fontWeight: 700, padding: "8px 12px", border: "2px solid #2d6a4f", borderRadius: 8, background: "white", color: "#2d6a4f", cursor: "pointer" }}
                    >
                      {portionOpts.map(o => <option key={o} value={o}>{o} {base.unit === "egg" ? "eggs" : "servings"}</option>)}
                    </select>
                  </div>
                  {(() => {
                    const yld = mealYield(meal, factor);
                    return yld ? (
                      <div style={{ fontSize: 13, color: "#2d6a4f", fontWeight: 800, marginBottom: 6, textAlign: "center" }}>{"\uD83C\uDF7D\uFE0F"} Makes ~{yld.count} {yld.label}</div>
                    ) : null;
                  })()}
                  {base.unit !== "egg" && (
                    <div style={{ fontSize: 11, color: "#2d6a4f", fontWeight: 600, marginBottom: 10, textAlign: "right", opacity: 0.8 }}>{"\u2248"} {servingsToLbs(currentPortion)} lbs {meal.protein.replace(/^[\d.]+\s*(lbs?|eggs?)\s*/i, "").trim()}</div>
                  )}
                  {(() => {
                    const displayServings = base.unit === "egg" ? Math.max(1, Math.round(currentPortion / 2)) : currentPortion;
                    const totalKcal = mealKcal(meal, factor);
                    const perServingKcal = Math.round(totalKcal / displayServings / 10) * 10;
                    const lbsRef = base.unit === "egg" ? null : servingsToLbs(currentPortion);
                    const totalProtein = base.unit === "egg"
                      ? Math.round(currentPortion * proteinGramsPer(meal.protein))
                      : Math.round(lbsRef * proteinGramsPer(meal.protein));
                    const perServingProtein = Math.round(totalProtein / displayServings);
                    return (
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 12 }}>
                        <div style={{ textAlign: "center", flex: 1 }}>
                          <div style={{ fontWeight: 800, color: "#2d6a4f", fontSize: 13 }}>~{perServingKcal}</div>
                          <div style={{ color: "#2d6a4f", fontSize: 10, textTransform: "uppercase", letterSpacing: 0.3, opacity: 0.7 }}>cal ea</div>
                        </div>
                        <div style={{ textAlign: "center", flex: 1, borderLeft: "1px solid #b8dec9" }}>
                          <div style={{ fontWeight: 800, color: "#2d6a4f", fontSize: 13 }}>~{perServingProtein}g</div>
                          <div style={{ color: "#2d6a4f", fontSize: 10, textTransform: "uppercase", letterSpacing: 0.3, opacity: 0.7 }}>protein ea</div>
                        </div>
                        <div style={{ textAlign: "center", flex: 1, borderLeft: "1px solid #b8dec9" }}>
                          <div style={{ fontWeight: 800, color: "#2d6a4f", fontSize: 13 }}>~${Math.round(mealCost(meal, factor))}</div>
                          <div style={{ color: "#2d6a4f", fontSize: 10, textTransform: "uppercase", letterSpacing: 0.3, opacity: 0.7 }}>est cost</div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {(() => {
                  const hits = omitFoods.filter(f => (meal.name + " " + meal.ingredients.map(i=>i.item).join(" ")).toLowerCase().includes(f.toLowerCase()));
                  if (!hits.length) return null;
                  return <div style={{ marginTop: 14, padding: "8px 12px", background: "#fdf3e7", border: "1px solid #f0d9b8", borderRadius: 8, fontSize: 12, color: "#b45309", fontWeight: 700 }}>{"\u270B"} Leave out: {hits.join(", ")}</div>;
                })()}
                {isCrock(meal) && factorFor(meal) > 1.2 && (
                  <div style={{ marginTop: 12, padding: "8px 12px", background: "#fff4e6", border: "1px solid #f4c77e", borderRadius: 8, fontSize: 12, color: "#b45309", fontWeight: 600 }}>{"\uD83C\uDF72"} Big batch: a 6-qt crockpot fits about 8 servings. Use a 7-8 qt or split between two cookers.</div>
                )}
                {meal.kid && (
                  <div style={{ marginTop: 12, padding: "8px 12px", background: "#fdf0f6", border: "1px solid #f3c4dc", borderRadius: 8, fontSize: 12, color: "#9d2c64", lineHeight: 1.45 }}><b>{"\uD83C\uDF89"} Make it fun:</b> {meal.kid}</div>
                )}
                {meal.freeze && (
                  <div style={{ marginTop: 12, padding: "8px 12px", background: "#eef6fc", border: "1px solid #b6d7ef", borderRadius: 8, fontSize: 12, color: "#1f5f8b", lineHeight: 1.45 }}><b>{"\u2744\uFE0F"} Freezer:</b> {meal.freeze}</div>
                )}
                {meal.quick && (
                  <div style={{ marginTop: 14, padding: "8px 12px", background: "#fff8e6", border: "1px solid #f5e3ad", borderRadius: 8, fontSize: 12, color: "#8a6d1a", fontWeight: 600 }}>{"\u23F1\uFE0F"} {meal.quick}</div>
                )}
                <div style={{ fontSize: 13, fontWeight: 800, color: "#2d6a4f", marginTop: 18, marginBottom: 6 }}>INGREDIENTS</div>
                {meal.ingredients.map((ing, i) => (
                  <div key={i} style={{ fontSize: 13, padding: "3px 0", color: "#333" }}>{E.bullet} {scaleQty(ing.qty, factor, ing.item)} {ing.item}</div>
                ))}

                <div style={{ fontSize: 13, fontWeight: 800, color: "#b45309", marginTop: 16, marginBottom: 6 }}>STEPS</div>
                {buildStepAmounts(meal, factor).map((st, i) => (
                  <div key={i} style={s.stepRow}>
                    <div style={s.stepNum}>{i + 1}</div>
                    <div>{st.segs.map((g, k) => g.b ? <b key={k} style={{ color: "#2d6a4f" }}>{g.t}</b> : <span key={k}>{g.t}</span>)}</div>
                  </div>
                ))}

                {babyMode && (
                  <div style={s.babyBox}>
                    <div style={s.babyTitle}>{E.baby} For baby</div>
                    <div style={s.babyText}>{meal.baby}</div>
                  </div>
                )}

                {/* Add or Remove button */}
                {alreadyAdded ? (
                  <button
                    onClick={() => { removeMealFromWeek(meal.id); }}
                    style={{ ...s.btn("ghost"), width: "100%", flex: "none", marginTop: 20, borderColor: "#b45309", color: "#b45309" }}
                  >{"\u2212"} Remove from this week</button>
                ) : (
                  <button
                    onClick={() => { addMealToWeek(meal.id); setBrowseDetailAndPersist(null); }}
                    style={{ ...s.btn("primary"), width: "100%", flex: "none", marginTop: 20 }}
                  >+ Add to this week</button>
                )}

                <button
                  onClick={() => openCookMode(meal.id)}
                  style={{ ...s.btn("amber"), width: "100%", flex: "none", marginTop: 10 }}
                >{"\uD83D\uDC68\u200D\uD83C\uDF73"} Start Cook Mode</button>

                {/* Similar meals */}
                {similar.length > 0 && (
                  <>
                    <div style={{ fontSize: 13, fontWeight: 800, color: "#2d6a4f", marginTop: 28, marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>You might also like</div>
                    {similar.map(sm => (
                      <div key={sm.id} style={{ ...s.card(false, false), cursor: "pointer" }} onClick={() => { setBrowseDetailAndPersist(sm.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 22 }}>
                            {sm.emoji}
                            {sm.tags.includes("quick") && <span style={{ fontSize: 13, marginLeft: 2 }}>{"\u26A1"}</span>}
                          </span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>{sm.name}</div>
                            <div style={{ fontSize: 11, color: "#666", marginTop: 2 }}>{E.clock} {timeLabel(sm)}</div>
                          </div>
                          <span style={{ fontSize: 18, color: "#bbb" }}>{E.arrR}</span>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            );
          })()}

          {/* List view */}
          {browseDetail === null && (
            <div style={{ padding: 16 }}>
              <input
                type="text"
                value={browseSearch}
                onChange={e => setBrowseSearch(e.target.value)}
                placeholder="Search meals..."
                style={{ width: "100%", padding: "12px 14px", fontSize: 14, border: "2px solid #ddd", borderRadius: 10, boxSizing: "border-box", marginBottom: 10, fontFamily: "inherit" }}
              />
              <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 14, paddingBottom: 4, WebkitOverflowScrolling: "touch" }}>
                {["all","quick","kids","crockpot","sheetpan","grill","freezer","soup","chicken","beef","turkey","steak","eggs","pasta","rice","tortilla","potato","italian","mexican","asian"].filter(f => !["sheetpan","grill","freezer","kids"].includes(f) || MEALS.some(m => m.tags.includes(f))).map(f => (
                  <button
                    key={f}
                    onClick={() => setBrowseFilter(f)}
                    style={{ padding: "6px 14px", borderRadius: 16, border: "none", fontSize: 12, fontWeight: 700, cursor: "pointer", background: browseFilter === f ? "#2d6a4f" : "#e9e9e4", color: browseFilter === f ? "white" : "#555", textTransform: "capitalize", whiteSpace: "nowrap", flexShrink: 0 }}
                  >{f === "sheetpan" ? "sheet pan" : f === "kids" ? "kid favorites" : f}</button>
                ))}
              </div>

              {(() => {
                const search = browseSearch.toLowerCase();
                const asianTags = ["asian","chinese","japanese","korean","thai","indian"];
                const filtered = MEALS.filter(m => {
                  if (mealHasExcludedFood(m, excludeFoods)) return false;
                  if (browseFilter !== "all") {
                    if (browseFilter === "asian") {
                      if (!m.tags.some(t => asianTags.includes(t))) return false;
                    } else if (browseFilter === "soup") {
                      if ((MEAL_META[m.id] || {}).cat !== "soup") return false;
                    } else if (!m.tags.includes(browseFilter)) return false;
                  }
                  if (search) {
                    // Match name or tags; "slow cooker" / "crock pot" also find crockpot meals
                    const hay = (m.name + " " + m.tags.join(" ") + (isCrock(m) ? " slow cooker crock pot crock-pot" : "")).toLowerCase();
                    if (!hay.includes(search)) return false;
                  }
                  return true;
                });
                if (filtered.length === 0) return (
                  <div style={{ padding: 40, textAlign: "center" }}>
                    <div style={{ fontSize: 36, marginBottom: 12 }}>{"\uD83D\uDD0D"}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#444", marginBottom: 6 }}>No meals match</div>
                    <div style={{ fontSize: 13, color: "#888", marginBottom: 16 }}>{browseSearch ? `Nothing called "${browseSearch}"` : "Try a different filter"}</div>
                    <button onClick={() => { setBrowseSearch(""); setBrowseFilter("all"); }} style={{ ...s.btn("secondary"), flex: "none", padding: "10px 20px" }}>Clear filters</button>
                  </div>
                );
                return filtered.map(meal => {
                  const isSelected = selected.includes(meal.id);
                  return (
                    <div key={meal.id} style={{ ...s.card(false, false), cursor: "pointer" }} onClick={() => setBrowseDetailAndPersist(meal.id)}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 24 }}>
                          {meal.emoji}
                          {meal.tags.includes("quick") && <span style={{ fontSize: 14, marginLeft: 2 }}>{"\u26A1"}</span>}
                        </span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.3 }}>{meal.name}</div>
                          <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{E.clock} {timeLabel(meal)}</div>
                        </div>
                        {isSelected && <span style={{ fontSize: 20, color: "#2d6a4f", fontWeight: 900 }}>{E.check}</span>}
                      </div>
                    </div>
                  );
                });
              })()}
            </div>
          )}
        </div>
      )}

      {/* WHAT CAN I MAKE */}
      {finderOpen && (
        <div style={{ position: "fixed", inset: 0, background: "#FAFAF7", zIndex: 150, overflow: "auto", paddingBottom: 40 }}>
          <div style={{ ...s.header, position: "sticky", top: 0, zIndex: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => { setFinderOpen(false); }} style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.35)", color: "white", padding: "8px 12px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>{E.arrL} Back</button>
              <h2 style={{ ...s.headerTitle, fontSize: 20 }}>What Can I Make?</h2>
            </div>
          </div>

          <div style={{ padding: 16 }}>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 14, lineHeight: 1.4 }}>Check off what you have. Meals that use your ingredients will show below, best matches first.</div>

            {/* Curated ingredient groups - items that define a meal, not pantry staples */}
            {(() => {
              // Groups: each entry = [label, keywords that match in ingredient names]
              const GROUPS = [
                { title: "Proteins", items: [
                  { label: "chicken breast", match: ["chicken breast","chicken tender","chicken cutlet"] },
                  { label: "chicken thighs", match: ["chicken thigh","chicken drumstick"] },
                  { label: "ground chicken", match: ["ground chicken"] },
                  { label: "ground beef", match: ["ground beef"] },
                  { label: "steak", match: ["steak","sirloin","flank","skirt","ribeye"] },
                  { label: "ground turkey", match: ["ground turkey"] },
                  { label: "bacon", match: ["bacon"] },
                  { label: "eggs", match: ["eggs"] },
                ]},
                { title: "Veggies", items: [
                  { label: "broccoli", match: ["broccoli"] },
                  { label: "bell peppers", match: ["bell pepper"] },
                  { label: "carrots", match: ["carrot"] },
                  { label: "spinach", match: ["spinach"] },
                  { label: "green beans", match: ["green bean"] },
                  { label: "sweet potatoes", match: ["sweet potato"] },
                  { label: "potatoes", match: ["yukon potato","russet potato","baby potato"," potato"] },
                  { label: "zucchini", match: ["zucchini"] },
                  { label: "mushrooms", match: ["mushroom"] },
                  { label: "cabbage", match: ["cabbage"] },
                  { label: "tomatoes", match: ["tomato","cherry tomato"] },
                  { label: "lettuce", match: ["lettuce"] },
                  { label: "cucumber", match: ["cucumber"] },
                  { label: "avocado", match: ["avocado"] },
                  { label: "corn", match: ["corn"] },
                  { label: "peas", match: ["peas"] },
                ]},
                { title: "Carbs", items: [
                  { label: "rice", match: ["white rice","basmati rice"] },
                  { label: "pasta", match: ["penne","spaghetti","rotini","fettuccine","ziti","macaroni","bowtie","pappardelle","lasagna","orzo","egg noodle","lo mein","chow mein","rice noodle","yakisoba","angel hair"] },
                  { label: "tortillas", match: ["tortilla"] },
                  { label: "bread", match: ["buns","english muffin","pita","sourdough","slider","crusty bread"] },
                  { label: "polenta", match: ["polenta"] },
                  { label: "cornbread", match: ["cornbread"] },
                  { label: "waffles", match: ["waffle"] },
                  { label: "biscuits", match: ["biscuit"] },
                ]},
                { title: "Dairy & Sauces", items: [
                  { label: "cheese", match: ["shredded cheese","mozzarella","parmesan","feta","cheese slice","fresh mozzarella","ricotta"] },
                  { label: "sour cream", match: ["sour cream"] },
                  { label: "greek yogurt", match: ["greek yogurt"] },
                  { label: "heavy cream", match: ["heavy cream"] },
                  { label: "ranch", match: ["ranch"] },
                  { label: "salsa", match: ["salsa"] },
                  { label: "marinara", match: ["marinara"] },
                  { label: "pesto", match: ["pesto"] },
                  { label: "BBQ sauce", match: ["bbq sauce"] },
                ]},
              ];

              return GROUPS.map(group => (
                <div key={group.title} style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#2d6a4f", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{group.title}</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {group.items.map(opt => {
                      const on = finderIngredients.includes(opt.label);
                      return (
                        <button
                          key={opt.label}
                          onClick={() => {
                            setFinderIngredients(on ? finderIngredients.filter(x => x !== opt.label) : [...finderIngredients, opt.label]);
                          }}
                          style={{ padding: "7px 12px", borderRadius: 16, border: on ? "2px solid #2d6a4f" : "2px solid #ddd", fontSize: 12, fontWeight: 700, cursor: "pointer", background: on ? "#2d6a4f" : "white", color: on ? "white" : "#555" }}
                        >{on ? `${E.check} ` : ""}{opt.label}</button>
                      );
                    })}
                  </div>
                </div>
              ));
            })()}

            {/* Clear button */}
            {finderIngredients.length > 0 && (
              <button onClick={() => setFinderIngredients([])} style={{ ...s.btn("ghost"), flex: "none", marginBottom: 14 }}>Clear all ({finderIngredients.length})</button>
            )}

            {/* Matched meals - uses same GROUPS logic to score */}
            {finderIngredients.length === 0 ? (
              <div style={{ padding: 40, textAlign: "center" }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{"\uD83E\uDD58"}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#444", marginBottom: 6 }}>Pick ingredients to start</div>
                <div style={{ fontSize: 13, color: "#888", lineHeight: 1.4 }}>Tap a few things from above and we'll show you meals you can make.</div>
              </div>
            ) : (() => {
              // Rebuild GROUPS lookup for scoring
              const GROUPS = [
                { title: "Proteins", items: [
                  { label: "chicken breast", match: ["chicken breast","chicken tender","chicken cutlet"] },
                  { label: "chicken thighs", match: ["chicken thigh","chicken drumstick"] },
                  { label: "ground chicken", match: ["ground chicken"] },
                  { label: "ground beef", match: ["ground beef"] },
                  { label: "steak", match: ["steak","sirloin","flank","skirt","ribeye"] },
                  { label: "ground turkey", match: ["ground turkey"] },
                  { label: "bacon", match: ["bacon"] },
                  { label: "eggs", match: ["eggs"] },
                ]},
                { title: "Veggies", items: [
                  { label: "broccoli", match: ["broccoli"] },
                  { label: "bell peppers", match: ["bell pepper"] },
                  { label: "carrots", match: ["carrot"] },
                  { label: "spinach", match: ["spinach"] },
                  { label: "green beans", match: ["green bean"] },
                  { label: "sweet potatoes", match: ["sweet potato"] },
                  { label: "potatoes", match: ["yukon potato","russet potato","baby potato"," potato"] },
                  { label: "zucchini", match: ["zucchini"] },
                  { label: "mushrooms", match: ["mushroom"] },
                  { label: "cabbage", match: ["cabbage"] },
                  { label: "tomatoes", match: ["tomato","cherry tomato"] },
                  { label: "lettuce", match: ["lettuce"] },
                  { label: "cucumber", match: ["cucumber"] },
                  { label: "avocado", match: ["avocado"] },
                  { label: "corn", match: ["corn"] },
                  { label: "peas", match: ["peas"] },
                ]},
                { title: "Carbs", items: [
                  { label: "rice", match: ["white rice","basmati rice"] },
                  { label: "pasta", match: ["penne","spaghetti","rotini","fettuccine","ziti","macaroni","bowtie","pappardelle","lasagna","orzo","egg noodle","lo mein","chow mein","rice noodle","yakisoba","angel hair"] },
                  { label: "tortillas", match: ["tortilla"] },
                  { label: "bread", match: ["buns","english muffin","pita","sourdough","slider","crusty bread"] },
                  { label: "polenta", match: ["polenta"] },
                  { label: "cornbread", match: ["cornbread"] },
                  { label: "waffles", match: ["waffle"] },
                  { label: "biscuits", match: ["biscuit"] },
                ]},
                { title: "Dairy & Sauces", items: [
                  { label: "cheese", match: ["shredded cheese","mozzarella","parmesan","feta","cheese slice","fresh mozzarella","ricotta"] },
                  { label: "sour cream", match: ["sour cream"] },
                  { label: "greek yogurt", match: ["greek yogurt"] },
                  { label: "heavy cream", match: ["heavy cream"] },
                  { label: "ranch", match: ["ranch"] },
                  { label: "salsa", match: ["salsa"] },
                  { label: "marinara", match: ["marinara"] },
                  { label: "pesto", match: ["pesto"] },
                  { label: "BBQ sauce", match: ["bbq sauce"] },
                ]},
              ];
              const labelToMatches = {};
              GROUPS.forEach(g => g.items.forEach(i => labelToMatches[i.label] = i.match));

              function mealMatchesLabel(meal, label) {
                const patterns = labelToMatches[label] || [label];
                return meal.ingredients.some(ing => {
                  const name = ing.item.toLowerCase();
                  return patterns.some(p => name.includes(p.toLowerCase()));
                });
              }

              const scored = MEALS.map(meal => {
                const matched = finderIngredients.filter(f => mealMatchesLabel(meal, f));
                return { meal, matchCount: matched.length, matched };
              })
                .filter(x => x.matchCount > 0)
                .sort((a,b) => b.matchCount - a.matchCount);

              if (scored.length === 0) return (
                <div style={{ padding: 40, textAlign: "center" }}>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{"\uD83E\uDD14"}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#444", marginBottom: 6 }}>No matches yet</div>
                  <div style={{ fontSize: 13, color: "#888" }}>Try adding more common proteins like chicken or beef.</div>
                </div>
              );

              return scored.map(({ meal, matchCount, matched }) => {
                const isSelected = selected.includes(meal.id);
                return (
                  <div key={meal.id} style={{ ...s.card(false, false), cursor: "pointer" }} onClick={() => { setBrowseDetailAndPersist(meal.id); setBrowseOpenAndPersist(true); setFinderOpen(false); setCameFromFinder(true); }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 24 }}>
                        {meal.emoji}
                        {meal.tags.includes("quick") && <span style={{ fontSize: 14, marginLeft: 2 }}>{"\u26A1"}</span>}
                      </span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.3 }}>{meal.name}</div>
                        <div style={{ fontSize: 12, color: "#2d6a4f", marginTop: 2, fontWeight: 700 }}>Uses {matchCount} of your ingredients</div>
                        <div style={{ fontSize: 11, color: "#666", marginTop: 2 }}>{matched.join(", ")}</div>
                      </div>
                      {isSelected && <span style={{ fontSize: 20, color: "#2d6a4f", fontWeight: 900 }}>{E.check}</span>}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}

      {/* COOK MODE */}
      {cookMealId !== null && (() => {
        const meal = MEALS.find(m => m.id === cookMealId);
        if (!meal) return null;
        const totalSteps = meal.steps.length;
        const currentStepText = meal.steps[cookStep];
        const cookStepInfo = buildStepAmounts(meal, factorFor(meal))[cookStep] || { segs: [{ t: currentStepText }], amounts: [] };
        const timerSecs = extractTimerSeconds(currentStepText);
        const fmt = (s) => {
          // Hours for long crockpot timers: 10:00:00 instead of 600:00
          const h = Math.floor(s / 3600);
          const m = Math.floor((s % 3600) / 60);
          const sec = s % 60;
          if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
          return `${m}:${sec.toString().padStart(2, "0")}`;
        };

        // Compute remaining time for each running timer
        const now = Date.now();
        const activeTimers = cookTimers.map(t => {
          const elapsed = Math.floor((now - t.startedAt) / 1000);
          const remaining = Math.max(0, t.seconds - elapsed);
          return { ...t, remaining };
        });
        // Has the user already started a timer for THIS step? (don't show start button if so)
        const currentStepTimerStarted = cookTimers.some(t => t.stepIndex === cookStep);

        // Try to derive a friendly label for a new timer based on the step text
        function deriveLabel(stepText) {
          if (!stepText) return "Timer";
          const lower = stepText.toLowerCase();
          if (lower.includes("rice")) return "\uD83C\uDF5A Rice";
          if (lower.includes("pasta") || lower.includes("noodle")) return "\uD83C\uDF5D Pasta";
          if (lower.includes("bake") || lower.includes("oven") || lower.includes("roast")) return "\uD83D\uDD25 Oven";
          if (lower.includes("simmer")) return "\uD83C\uDF72 Simmer";
          if (lower.includes("steam")) return "\uD83D\uDCA8 Steam";
          if (lower.includes("rest")) return "\u23F8\uFE0F Rest";
          if (lower.includes("marinate")) return "\uD83C\uDFAF Marinate";
          if (lower.includes("boil")) return "\uD83D\uDCA7 Boil";
          if (lower.includes("chicken")) return "\uD83D\uDC14 Chicken";
          if (lower.includes("beef") || lower.includes("steak")) return "\uD83E\uDD69 Beef";
          if (lower.includes("turkey")) return "\uD83E\uDD83 Turkey";
          return "\u23F1 Timer";
        }

        // Find ingredients mentioned in the current step, to display amounts
        function ingredientsInStep(stepText) {
          if (!stepText) return [];
          const lower = stepText.toLowerCase();
          const found = [];
          meal.ingredients.forEach(ing => {
            const item = ing.item.toLowerCase().replace(/\(.*?\)/g, "").trim();
            const words = item.split(/[\s,]+/).filter(Boolean);
            // Head noun = last word (e.g. "broth" in "chicken broth") - avoids false hits
            const head = words[words.length - 1].replace(/ies$/, "y").replace(/s$/, "");
            const headRe = new RegExp("\\b" + head.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
            let hit = head.length > 2 && headRe.test(lower);
            // Protein items can also match on the protein word ("add chicken")
            if (!hit && ing.aisle === "Proteins") {
              hit = words.some(w => ["chicken","beef","steak","turkey","sirloin","flank"].includes(w) && lower.includes(w));
            }
            // Full phrase always counts
            if (!hit && item.length > 4) hit = lower.includes(item);
            if (hit) found.push(ing);
          });
          return found;
        }
        const stepIngredients = ingredientsInStep(currentStepText);
        const cookFactor = factorFor(meal);

        return (
          <div style={{ position: "fixed", inset: 0, background: "#1a1a1a", color: "white", zIndex: 200, display: "flex", flexDirection: "column" }}>
            {/* Header */}
            <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <button
                onClick={closeCookMode}
                style={{ background: "transparent", border: "1px solid #555", color: "white", padding: "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}
              >Exit</button>
              <div style={{ flex: 1, textAlign: "center", fontSize: 13, color: "#aaa" }}>
                Step {cookStep + 1} of {totalSteps}
              </div>
              <span style={{ fontSize: 24 }}>{meal.emoji}</span>
            </div>

            {/* Progress bar */}
            <div style={{ height: 4, background: "#333" }}>
              <div style={{ width: `${((cookStep + 1) / totalSteps) * 100}%`, height: "100%", background: "#52b788", transition: "width 0.3s" }}></div>
            </div>

            {/* Active timer chips - shown across all steps */}
            {activeTimers.length > 0 && (
              <div style={{ padding: "10px 12px", background: "#0f0f0f", borderBottom: "1px solid #333", display: "flex", gap: 8, overflowX: "auto", flexShrink: 0 }}>
                {activeTimers.map(t => {
                  const done = t.remaining === 0;
                  return (
                    <div key={t.id} style={{ flexShrink: 0, padding: "8px 12px", background: done ? "#52b788" : "#2a2a2a", borderRadius: 999, display: "flex", alignItems: "center", gap: 8, border: done ? "2px solid #52b788" : "1px solid #444" }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: done ? "white" : "#ccc" }}>{t.label}</span>
                      <span style={{ fontSize: 14, fontWeight: 800, fontFamily: "monospace", color: done ? "white" : "#52b788" }}>{done ? "DONE!" : fmt(t.remaining)}</span>
                      <button
                        onClick={() => dismissCookTimer(t.id)}
                        style={{ background: "transparent", border: "none", color: done ? "white" : "#888", fontSize: 16, cursor: "pointer", padding: "0 4px", fontWeight: 700, lineHeight: 1 }}
                        title="Dismiss"
                      >{"\u00D7"}</button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Meal title */}
            <div style={{ padding: "16px 20px 0", fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "#aaa" }}>{meal.name}</div>

            {/* Current step - big text */}
            <div style={{ flex: 1, padding: "24px 20px", display: "flex", flexDirection: "column", justifyContent: "flex-start", overflow: "auto" }}>
              <div style={{ marginTop: "auto" }}></div>
              <div style={{ fontSize: 22, lineHeight: 1.5, fontWeight: 500, color: "white" }}>{cookStepInfo.segs.map((g, k) => g.b ? <b key={k} style={{ color: "#95d5b2", fontWeight: 800 }}>{g.t}</b> : <span key={k}>{g.t}</span>)}</div>

              {/* Amounts for ingredients in this step */}
              {(() => {
                // This step's own amounts; unmeasured items (chicken, peppers...) show their full scaled amount
                const rows = [];
                cookStepInfo.amounts.forEach(a => { if (!rows.some(r => r.item === a.item)) rows.push({ item: a.item, qty: a.qty + (a.layer ? " per layer" : "") }); });
                stepIngredients.forEach(ing => {
                  if (rows.some(r => r.item === ing.item) || MEASURED_QTY_RE.test(ing.qty)) return;
                  rows.push({ item: ing.item, qty: scaleQty(ing.qty, cookFactor, ing.item) });
                });
                if (!rows.length) return null;
                return (
                  <div style={{ marginTop: 18, padding: "12px 14px", background: "#242424", borderRadius: 12, border: "1px solid #3a3a3a" }}>
                    <div style={{ fontSize: 11, fontWeight: 800, color: "#52b788", letterSpacing: 1, marginBottom: 8 }}>AMOUNTS FOR THIS STEP</div>
                    {rows.map((r, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "4px 0", fontSize: 15 }}>
                        <span style={{ color: "#ccc" }}>{r.item}</span>
                        <span style={{ color: "white", fontWeight: 700, whiteSpace: "nowrap" }}>{r.qty}</span>
                      </div>
                    ))}
                  </div>
                );
              })()}

              {/* Leave-out reminder (from avoid foods) */}
              {(() => {
                const hits = omitFoods.filter(f => (meal.name + " " + meal.ingredients.map(i=>i.item).join(" ")).toLowerCase().includes(f.toLowerCase()));
                if (!hits.length) return null;
                return <div style={{ marginTop: 14, padding: "10px 14px", background: "#3a2a10", border: "1px solid #6b4a1a", borderRadius: 10, fontSize: 13, color: "#e8b96a", fontWeight: 700 }}>{"\u270B"} Leave out: {hits.join(", ")}</div>;
              })()}

              {/* Baby portion on the last step */}
              {babyMode && cookStep === totalSteps - 1 && meal.baby && (
                <div style={{ marginTop: 14, padding: "12px 14px", background: "#2a1f2e", border: "1px solid #5a4a6b", borderRadius: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#c9a0e8", letterSpacing: 1, marginBottom: 4 }}>{"\uD83D\uDC76"} BABY PORTION</div>
                  <div style={{ fontSize: 14, color: "#ddd", lineHeight: 1.4 }}>{meal.baby}</div>
                </div>
              )}

              {/* Add timer button if this step has a duration and timer not yet started */}
              {timerSecs && !currentStepTimerStarted && (
                <button
                  onClick={() => {
                    const newTimer = { id: Date.now() + Math.random(), label: deriveLabel(currentStepText), seconds: timerSecs, startedAt: Date.now(), stepIndex: cookStep };
                    setCookTimers(prev => [...prev, newTimer]);
                    setCookTimerTick(0);
                  }}
                  style={{ marginTop: 28, padding: "16px 20px", background: "#b45309", color: "white", border: "none", borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: "pointer", alignSelf: "flex-start" }}
                >{"\u23F1"} Start {fmt(timerSecs)} timer ({deriveLabel(currentStepText)})</button>
              )}
              <div style={{ marginBottom: "auto" }}></div>
            </div>

            {/* Nav buttons */}
            <div style={{ padding: "16px 20px 28px", borderTop: "1px solid #333", display: "flex", gap: 10 }}>
              <button
                onClick={() => { if (cookStep > 0) { setCookStep(cookStep - 1); } }}
                disabled={cookStep === 0}
                style={{ flex: 1, padding: "16px 20px", background: "transparent", border: "2px solid #555", color: cookStep === 0 ? "#555" : "white", borderRadius: 12, fontSize: 16, fontWeight: 700, cursor: cookStep === 0 ? "default" : "pointer" }}
              >{E.arrL} Back</button>
              {cookStep < totalSteps - 1 ? (
                <button
                  onClick={() => { setCookStep(cookStep + 1); }}
                  style={{ flex: 2, padding: "16px 20px", background: "#52b788", border: "none", color: "white", borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: "pointer" }}
                >Next {E.arrR}</button>
              ) : (
                <button
                  onClick={() => { showToast("Nice work! \uD83C\uDF89 Enjoy your meal"); closeCookMode(); }}
                  style={{ flex: 2, padding: "16px 20px", background: "#52b788", border: "none", color: "white", borderRadius: 12, fontSize: 16, fontWeight: 800, cursor: "pointer" }}
                >{E.check} Done!</button>
              )}
            </div>
          </div>
        );
      })()}

      {/* TOAST */}
      {toast && (
        <div style={{ ...s.toast, display: "flex", alignItems: "center", gap: 12 }}>
          <span>{toast}</span>
          {undoAction && (
            <button onClick={runUndo} style={{ background: "transparent", border: "none", color: "#7ee2a8", fontWeight: 800, fontSize: 14, cursor: "pointer", padding: "4px 8px", textDecoration: "underline" }}>Undo</button>
          )}
        </div>
      )}
    </div>
  );
}

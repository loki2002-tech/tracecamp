const lessons=[
 {
  "name": "Your first test · open a store",
  "pic": "brand",
  "manual": "Open the store. Look at the little browser tab above the address bar, then at the big Swag Labs logo. They look alike here but come from different parts of the page.",
  "concept": "A test is a recipe with a check at the end. Python reads the recipe. pytest finds the test and supplies a fresh tab. Playwright controls that tab. A method is an action attached to something, like goto on a page.",
  "watch": "The login screen opens. The tab title equals Swag Labs. No login or clicking is needed.",
  "edit": "Change only Swag Labs to Swag labs in the last line. Run again. Which letter caused the failure?",
  "answer": "The lowercase l changes the expected text. The real title still has a capital L. Restore Swag Labs and run again.",
  "sel": "driver.get(url) opens a site. Playwright uses page.goto(url). Selenium driver.title reads once. expect(page).to_have_title(...) retries.",
  "q": "Where does to_have_title look?",
  "a": "At the browser tab title from the document title, even when the large heading on the page says something else.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_1(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    expect(page).to_have_title(\"Swag Labs\")",
    "expect(page) points the check at the tab. to_have_title waits for the tab title to equal the quoted words, including spaces and capitals. If it stays different, pytest reports a failure."
   ]
  ],
  "doc": "writing-tests"
 },
 {
  "name": "Read Python one symbol at a time",
  "pic": "brand",
  "manual": "Hover over the store tab to read the full title. Copy just the two words Swag Labs.",
  "concept": "A string is text inside quotes. A variable is a name for a value. One = stores a value. In page.title(), the dot chooses a method and () calls it. print shows a value in test output.",
  "watch": "Expand Test output and action history after running. You should see Swag Labs printed, then a passing check.",
  "edit": "Rename wanted to expected_title in both places. Keep the quotes around Swag Labs.",
  "answer": "Both names must match. If you rename only the first one, Python reports NameError when it reaches wanted.",
  "sel": "driver.title is a Selenium property. page.title() is a Playwright method, so you call it with parentheses.",
  "q": "Why keep the expected title separate from the actual title?",
  "a": "If you read the actual title and use it as the expected value, a wrong title could pass. Choose the expected value from the requirement.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_2(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    wanted = \"Swag Labs\"",
    "Create a name called wanted and store the expected title. The quotes mark text. They are not part of its value."
   ],
   [
    "    actual = page.title()",
    "Read the current tab title once. Save the result as actual. This read does not retry until the title is correct."
   ],
   [
    "    print(actual)",
    "Show the value in the test output. Printing helps you investigate but cannot fail the test by itself."
   ],
   [
    "    expect(page).to_have_title(wanted)",
    "Python replaces wanted with its saved text. Writing \"wanted\" would check for the literal word wanted."
   ]
  ],
  "doc": "api/class-page"
 },
 {
  "name": "Find a button without clicking",
  "pic": "login",
  "manual": "Right-click Login and choose Inspect. Read the highlighted input. type=\"submit\" makes it a button and value=\"Login\" supplies its name. In DevTools, open Accessibility to confirm its role and name.",
  "concept": "A locator is a description of what to find. Imagine saying “the button named Login”. get_by_role turns those words into a locator. Saving a locator does not press the button.",
  "watch": "Login stays on screen. The test passes without typing or submitting anything.",
  "edit": "Replace name=\"Login\" with name=\"Register\". Leave the role alone. What will Playwright wait for?",
  "answer": "There is no Register button here. The visibility check retries and fails. Restore Login. Do not increase the timeout for a wrong name.",
  "sel": "Selenium find_element(By.ID, \"login-button\") returns a web element. A Playwright locator searches again when used, even if the page redraws.",
  "q": "Does get_by_role click the control?",
  "a": "No. It describes a control. to_be_visible checks it and click presses it.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_3(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    button = page.get_by_role(\"button\", name=\"Login\")",
    "Store a locator in button. The first input says what kind of control to look for. The comma separates inputs. name= gives the accessible name, here Login. No click has happened."
   ],
   [
    "    expect(button).to_be_visible()",
    "Ask whether the Login control becomes visible. Empty parentheses mean no extra input. A visible button can still be disabled."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Click and read a validation message",
  "pic": "error",
  "manual": "Leave both fields blank. Click Login once. Read the red message. We deliberately want an error from the store.",
  "concept": "Start with what you already know. Locate Login and check it is visible. Add .click() to press it. Then find the message by its words. An expected application error can be a passing test.",
  "watch": "The message includes Username is required. The test passes because that is the expected behavior.",
  "edit": "Replace Username is required with Password is required in the check. Keep both boxes empty.",
  "answer": "Username is checked first. Restore Username is required. Day 5 fills the first field.",
  "sel": "Selenium element.click() and Playwright locator.click() look similar. Playwright waits for the control to become actionable. Check the result separately.",
  "q": "Why can a red error message mean a green test?",
  "a": "We are checking the validation rule for an empty form. Showing the expected message is correct behavior.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_4(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    button = page.get_by_role(\"button\", name=\"Login\")",
    "Store a locator in button. The first input says what kind of control to look for. The comma separates inputs. name= gives the accessible name, here Login. No click has happened."
   ],
   [
    "    expect(button).to_be_visible()",
    "Ask whether the Login control becomes visible. Empty parentheses mean no extra input. A visible button can still be disabled."
   ],
   [
    "    button.click()",
    "Use the locator saved in button. Playwright finds one matching control, waits until it can receive a click and clicks once. Without () you only refer to the method."
   ],
   [
    "    expect(page.get_by_text(\"Username is required\", exact=False)).to_be_visible()",
    "Read the inside first. get_by_text looks for those words within the longer error. exact=False allows a partial match. The outside checks that the message appears."
   ]
  ],
  "doc": "actionability"
 },
 {
  "name": "Type into one box and check its value",
  "pic": "user",
  "manual": "Inspect the Username field. Find placeholder=\"Username\". Type standard_user by hand. The hint disappears and your text takes its place.",
  "concept": "A placeholder is a hint. The value is what the box currently contains. Use fill to replace the value and to_have_value to check it. Input text is not a paragraph, so to_have_text is the wrong tool here.",
  "watch": "The username appears. The Password field remains empty. No button is pressed.",
  "edit": "Replace both occurrences of standard_user with learner. Leave Username unchanged.",
  "answer": "The test still passes. It checked typing, not whether the account exists.",
  "sel": "Selenium often uses clear() followed by send_keys(). Playwright fill() replaces the field in one operation.",
  "q": "When would you choose to_have_value?",
  "a": "Use it for an input value. Use to_have_text for words displayed inside an element such as a cart badge.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_5(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    expect(user).to_have_value(\"standard_user\")",
    "Check what is inside the saved field, including the underscore. This check says nothing about the password."
   ]
  ],
  "doc": "input"
 },
 {
  "name": "Log in with a demo account",
  "pic": "password",
  "manual": "Use standard_user and secret_sauce from the public login page. Click Login and find Products. Use only these demo credentials.",
  "concept": "A label tells us what a field is for. The Password box has an aria-label, so get_by_label can find it. After entering both values, we can join finding and clicking on one line.",
  "watch": "Products appears above the catalog. A passing test proves we reached the catalog in a fresh session.",
  "edit": "Use get_by_placeholder(\"Password\") instead of get_by_label(\"Password\").",
  "answer": "Both work here because the demo has both attributes. On another form inspect what is actually present.",
  "sel": "Selenium often uses an explicit wait for a visible element after login. A Playwright visibility assertion retries for the same goal.",
  "q": "Why check Products after clicking Login?",
  "a": "The click can succeed even if the credentials are rejected. Products is evidence that the next screen loaded.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_6(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Inspect HTML · IDs and CSS",
  "pic": "add",
  "manual": "Log in. Right-click the first Add to cart button and inspect its id. Compare the id on a second product.",
  "concept": "HTML describes the screen. An attribute is a named detail inside a tag. In CSS, # before a word means match its id. The # belongs in your selector, not in the HTML id.",
  "watch": "The backpack button is visible. None of the six Add to cart buttons has been clicked.",
  "edit": "Replace the id with #add-to-cart-sauce-labs-bike-light.",
  "answer": "The bike light also has a visible button. Inspect the name of the item before copying an id.",
  "sel": "By.ID takes the plain id. By.CSS_SELECTOR and page.locator both take the # prefix for an id.",
  "q": "Why avoid copying a long generated CSS path?",
  "a": "It can depend on wrappers or positions that change during redesign. Prefer a meaningful name or a stable id.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_7(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    add = page.locator(\"#add-to-cart-sauce-labs-backpack\")",
    "A CSS selector is an address in the page structure. # means id. Copy the id from Inspect, then put # before it inside quotes. This identifies the backpack button among six similar buttons."
   ],
   [
    "    expect(add).to_be_visible()",
    "Look for the one button described by the saved id. Do not press it yet."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Many matches · count before clicking",
  "pic": "bag",
  "manual": "After login count the product names, then count the Add to cart buttons. Inspect the shared data-test attribute on two names.",
  "concept": "A locator can match a group. A single click needs one target. to_have_count can check the whole group. A strict mode error means a single-target operation found more than one match.",
  "watch": "Both groups have six matches in the initial catalog.",
  "edit": "Change the expected button count to 1. Read the actual count in the report.",
  "answer": "The locator covers all six buttons. Restore 6. Tomorrow we narrow the search to one product.",
  "sel": "Selenium find_elements returns a list at that moment. A locator with to_have_count waits for the expected size.",
  "q": "Why not click the first Add button?",
  "a": "Sorting could put another product first. Scope the click to the product you mean.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_8(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    names = page.locator('[data-test=\"inventory-item-name\"]')",
    "Find every element carrying data-test=\"inventory-item-name\". The square brackets mean match an attribute. Save that description as names."
   ],
   [
    "    expect(names).to_have_count(6)",
    "Wait for 6 matching elements. This is a count, so use a number without quotes. Zero means no matching element remains."
   ],
   [
    "    buttons = page.get_by_role(\"button\", name=\"Add to cart\")",
    "Describe every button with the same accessible name. No action has been made yet."
   ],
   [
    "    expect(buttons).to_have_count(6)",
    "Wait for 6 matching elements. This is a count, so use a number without quotes. Zero means no matching element remains."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Choose a product by its name",
  "pic": "bag",
  "manual": "Find the backpack card, then its own Add to cart button. Click it and see the label change to Remove.",
  "concept": "Narrow a search in two passes. First find the product card by text. Then search inside that card. The same technique works for a row in an orders table.",
  "watch": "Only the backpack card has a Remove button.",
  "edit": "Change the product name to Sauce Labs Bike Light.",
  "answer": "The same steps now act inside the bike light card. The check must use the same saved card.",
  "sel": "A Selenium child lookup starts at a WebElement. Playwright chains a second locator from the first.",
  "q": "How can six matching buttons become one?",
  "a": "Find the six cards, filter by the requested product and locate the button inside that card.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_9(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    cards = page.locator('[data-test=\"inventory-item\"]')",
    "Find every element carrying data-test=\"inventory-item\". The square brackets mean match an attribute. Save that description as cards."
   ],
   [
    "    pack = cards.filter(has_text=\"Sauce Labs Backpack\")",
    "filter keeps only cards containing these words. has_text is a named input, like name in get_by_role."
   ],
   [
    "    expect(pack).to_have_count(1)",
    "Wait for 1 matching elements. This is a count, so use a number without quotes. Zero means no matching element remains."
   ],
   [
    "    pack.get_by_role(\"button\", name=\"Add to cart\").click()",
    "Search within pack instead of the whole page. Only the backpack button should match."
   ],
   [
    "    expect(pack.get_by_role(\"button\", name=\"Remove\")).to_be_visible()",
    "Use the same card to confirm its button changed. A Remove elsewhere would not satisfy this check."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Check the shopping cart badge",
  "pic": "cart",
  "manual": "Add one backpack. Look at the tiny number over the cart. Inspect it after adding because it does not exist when empty.",
  "concept": "to_have_text compares displayed text. to_have_count counts elements. One badge can display the number 2, so these checks answer different questions.",
  "watch": "One badge displays the text 1.",
  "edit": "Insert expect(badge).to_have_count(1) just before the last check.",
  "answer": "Both pass. One counts badge elements and the other checks the characters inside the badge.",
  "sel": "Selenium element.text reads once. Playwright expect(locator).to_have_text retries until it matches or times out.",
  "q": "How do you prove what product was added?",
  "a": "Open the cart and check the product name too. A badge is only a quantity.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_10(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    add = page.locator(\"#add-to-cart-sauce-labs-backpack\")",
    "A CSS selector is an address in the page structure. # means id. Copy the id from Inspect, then put # before it inside quotes. This identifies the backpack button among six similar buttons."
   ],
   [
    "    add.click()",
    "Click only the backpack button. Wait for a separate check to confirm what changed."
   ],
   [
    "    badge = page.locator('[data-test=\"shopping-cart-badge\"]')",
    "Square brackets match an HTML attribute. We choose the element whose data-test value is shopping-cart-badge. The outer single quotes let us keep double quotes around the value."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ]
  ],
  "doc": "test-assertions"
 },
 {
  "name": "Open a cart and check its URL",
  "pic": "basket",
  "manual": "Click the cart icon after adding a backpack. Read the address bar and find the product name on the new screen.",
  "concept": "A URL is the address in the browser bar. A title belongs to the tab. SauceDemo uses Swag Labs on multiple screens, so use the URL and a visible item together.",
  "watch": "The address ends in cart.html and the cart shows the backpack.",
  "edit": "Replace cart.html in the expected URL with inventory.html.",
  "answer": "That was the previous page. Restore cart.html and compare the final screenshot with the catalog.",
  "sel": "driver.current_url reads the address now. to_have_url waits for the expected destination.",
  "q": "Why use two checks after navigation?",
  "a": "The URL checks the destination. The product name checks that the intended data arrived.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_11(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    add = page.locator(\"#add-to-cart-sauce-labs-backpack\")",
    "A CSS selector is an address in the page structure. # means id. Copy the id from Inspect, then put # before it inside quotes. This identifies the backpack button among six similar buttons."
   ],
   [
    "    add.click()",
    "Click only the backpack button. Wait for a separate check to confirm what changed."
   ],
   [
    "    badge = page.locator('[data-test=\"shopping-cart-badge\"]')",
    "Square brackets match an HTML attribute. We choose the element whose data-test value is shopping-cart-badge. The outer single quotes let us keep double quotes around the value."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ],
   [
    "    page.locator('[data-test=\"shopping-cart-link\"]').click()",
    "The cart icon changes its accessible name when the count changes. Its data-test attribute stays the same. Click the element carrying that attribute."
   ],
   [
    "    expect(page).to_have_url(\"https://www.saucedemo.com/cart.html\")",
    "Use page because the address belongs to the tab. This string checks the whole URL."
   ],
   [
    "    expect(page.get_by_text(\"Sauce Labs Backpack\", exact=True)).to_be_visible()",
    "Check the product name. A count alone cannot tell us whether we added the correct product."
   ]
  ],
  "doc": "api/class-pageassertions"
 },
 {
  "name": "Remove an item and prove it is gone",
  "pic": "basket",
  "manual": "From a cart with one item, press Remove. Check the badge and the product row.",
  "concept": "A missing element differs from a hidden one. to_have_count(0) requires that nothing matches. to_be_hidden also allows an element that still exists but is invisible.",
  "watch": "The badge and the product row disappear.",
  "edit": "Change only the last expected count to 1.",
  "answer": "After removal there are zero rows. Restore 0. The check before removal proves the item was present first.",
  "sel": "Selenium often waits for invisibility. Use an exact count when removal from the page structure matters.",
  "q": "Why verify a starting state first?",
  "a": "A removal check could pass on an already empty cart. Verify the item exists before removing it.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_12(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    add = page.locator(\"#add-to-cart-sauce-labs-backpack\")",
    "A CSS selector is an address in the page structure. # means id. Copy the id from Inspect, then put # before it inside quotes. This identifies the backpack button among six similar buttons."
   ],
   [
    "    add.click()",
    "Click only the backpack button. Wait for a separate check to confirm what changed."
   ],
   [
    "    badge = page.locator('[data-test=\"shopping-cart-badge\"]')",
    "Square brackets match an HTML attribute. We choose the element whose data-test value is shopping-cart-badge. The outer single quotes let us keep double quotes around the value."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ],
   [
    "    page.locator('[data-test=\"shopping-cart-link\"]').click()",
    "The cart icon changes its accessible name when the count changes. Its data-test attribute stays the same. Click the element carrying that attribute."
   ],
   [
    "    expect(page.get_by_text(\"Sauce Labs Backpack\", exact=True)).to_be_visible()",
    "Check the product name. A count alone cannot tell us whether we added the correct product."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Remove\", exact=True).click()",
    "Click the button named Remove. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    expect(badge).to_have_count(0)",
    "Wait for 0 matching elements. This is a count, so use a number without quotes. Zero means no matching element remains."
   ],
   [
    "    rows = page.locator('[data-test=\"inventory-item\"]')",
    "Find every element carrying data-test=\"inventory-item\". The square brackets mean match an attribute. Save that description as rows."
   ],
   [
    "    expect(rows).to_have_count(0)",
    "Wait for 0 matching elements. This is a count, so use a number without quotes. Zero means no matching element remains."
   ]
  ],
  "doc": "test-assertions"
 },
 {
  "name": "Use a dropdown and verify sorting",
  "pic": "sort",
  "manual": "Select Price (low to high). Inspect the option text and compare the first and last prices.",
  "concept": "A native select contains options. label picks the human-readable option. first is a property, so there are no parentheses after it. Position is meaningful when testing order.",
  "watch": "The cheapest item is first at $7.99. This checks one boundary, not the full ordering.",
  "edit": "Choose Price (high to low) and expect $49.99 instead.",
  "answer": "The fleece jacket now appears first. Update both the choice and the expected boundary together.",
  "sel": "Selenium wraps a select in Select and calls select_by_visible_text. Playwright calls select_option on its locator.",
  "q": "Does checking the first price prove the list is sorted?",
  "a": "No. Compare every price numerically to the sorted sequence for full coverage.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_13(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    menu = page.get_by_role(\"combobox\", name=\"Sort products\")",
    "A regular single-choice dropdown has the role combobox. Its aria-label supplies the name."
   ],
   [
    "    menu.select_option(label=\"Price (low to high)\")",
    "Select by the words a user sees. Include the parentheses because they are part of the option label."
   ],
   [
    "    prices = page.locator('[data-test=\"inventory-item-price\"]')",
    "Find every element carrying data-test=\"inventory-item-price\". The square brackets mean match an attribute. Save that description as prices."
   ],
   [
    "    expect(prices.first).to_have_text(\"$7.99\")",
    "Take the first matching price in display order. Wait for its text to be $7.99."
   ]
  ],
  "doc": "input"
 },
 {
  "name": "Negative testing · locked account",
  "pic": "error",
  "manual": "Try the published locked_out_user account with the demo password. Read the specific error instead of assuming all login failures are the same.",
  "concept": "A negative test checks how the app responds to an invalid or restricted action. Assert the reason and confirm the protected page stays unavailable.",
  "watch": "The message includes locked out and Products is absent.",
  "edit": "Replace locked_out_user with standard_user.",
  "answer": "A normal login reaches Products, so the locked account expectation should fail. Restore the locked account.",
  "sel": "Both frameworks can check a message. In Playwright use to_contain_text for part of a longer message.",
  "q": "Why avoid checking only that login failed?",
  "a": "A network outage or missing password could also prevent login. A specific error identifies the rule under test.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_14(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"locked_out_user\")",
    "Use the publicly listed restricted test user."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    message = page.locator('[data-test=\"error\"]')",
    "Find every element carrying data-test=\"error\". The square brackets mean match an attribute. Save that description as message."
   ],
   [
    "    expect(message).to_contain_text(\"locked out\")",
    "Check that these two words appear somewhere in the error."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_hidden()",
    "Products should either be absent or invisible after the error appears."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Checkout · a required field",
  "pic": "info",
  "manual": "Add the backpack, open the cart, press Checkout, then Continue without entering details.",
  "concept": "Treat checkout as a sequence of smaller checks. At each step ask what proves we reached the next screen. A validation message should tell the user which field to fix.",
  "watch": "The store asks for a first name.",
  "edit": "Insert page.get_by_placeholder(\"First Name\").fill(\"Sam\") before Continue. Change First Name to Last Name in the expected error.",
  "answer": "The first field is now filled. Last Name is the next missing field.",
  "sel": "Selenium can use a CSS attribute selector for a placeholder. Playwright has get_by_placeholder for this exact job.",
  "q": "How do you test required fields independently?",
  "a": "Give all other fields valid values and leave just the field under test blank.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_15(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    add = page.locator(\"#add-to-cart-sauce-labs-backpack\")",
    "A CSS selector is an address in the page structure. # means id. Copy the id from Inspect, then put # before it inside quotes. This identifies the backpack button among six similar buttons."
   ],
   [
    "    add.click()",
    "Click only the backpack button. Wait for a separate check to confirm what changed."
   ],
   [
    "    badge = page.locator('[data-test=\"shopping-cart-badge\"]')",
    "Square brackets match an HTML attribute. We choose the element whose data-test value is shopping-cart-badge. The outer single quotes let us keep double quotes around the value."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ],
   [
    "    page.locator('[data-test=\"shopping-cart-link\"]').click()",
    "The cart icon changes its accessible name when the count changes. Its data-test attribute stays the same. Click the element carrying that attribute."
   ],
   [
    "    expect(page.get_by_text(\"Sauce Labs Backpack\", exact=True)).to_be_visible()",
    "Check the product name. A count alone cannot tell us whether we added the correct product."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Checkout\", exact=True).click()",
    "Click the button named Checkout. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Continue\", exact=True).click()",
    "Click the button named Continue. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    message = page.locator('[data-test=\"error\"]')",
    "Find every element carrying data-test=\"error\". The square brackets mean match an attribute. Save that description as message."
   ],
   [
    "    expect(message).to_contain_text(\"First Name is required\")",
    "Verify the first missing field. The app includes an Error prefix which this partial check permits."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Read an order summary",
  "pic": "total",
  "manual": "Use Sam, Lee and 12345 in the three fields. Continue and compare item price, tax and total. Stop before Finish.",
  "concept": "One test can contain checkpoints. Verify the product, the destination and the amount. Use a known example with a specified total, rather than copying the displayed total into the expected value during the test.",
  "watch": "The overview displays $32.39 including $2.40 tax.",
  "edit": "Change the final expected amount to $29.99.",
  "answer": "That is the subtotal. Read the Tax line, then restore the tax-inclusive amount.",
  "sel": "In both tools the expected price should come from an independent calculation or fixture.",
  "q": "What if the catalog price changes?",
  "a": "Check the product specification and tax rule before updating the test. Record the observed price and version.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_16(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    add = page.locator(\"#add-to-cart-sauce-labs-backpack\")",
    "A CSS selector is an address in the page structure. # means id. Copy the id from Inspect, then put # before it inside quotes. This identifies the backpack button among six similar buttons."
   ],
   [
    "    add.click()",
    "Click only the backpack button. Wait for a separate check to confirm what changed."
   ],
   [
    "    badge = page.locator('[data-test=\"shopping-cart-badge\"]')",
    "Square brackets match an HTML attribute. We choose the element whose data-test value is shopping-cart-badge. The outer single quotes let us keep double quotes around the value."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ],
   [
    "    page.locator('[data-test=\"shopping-cart-link\"]').click()",
    "The cart icon changes its accessible name when the count changes. Its data-test attribute stays the same. Click the element carrying that attribute."
   ],
   [
    "    expect(page.get_by_text(\"Sauce Labs Backpack\", exact=True)).to_be_visible()",
    "Check the product name. A count alone cannot tell us whether we added the correct product."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Checkout\", exact=True).click()",
    "Click the button named Checkout. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    page.get_by_placeholder(\"First Name\").fill(\"Sam\")",
    "Locate the empty field by its First Name hint and enter Sam. This is invented practice data."
   ],
   [
    "    page.get_by_placeholder(\"Last Name\").fill(\"Lee\")",
    "Locate the empty field by its Last Name hint and enter Lee. This is invented practice data."
   ],
   [
    "    page.get_by_placeholder(\"Zip/Postal Code\").fill(\"12345\")",
    "Locate the empty field by its Zip/Postal Code hint and enter 12345. This is invented practice data."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Continue\", exact=True).click()",
    "Click the button named Continue. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    expect(page.locator('[data-test=\"total-label\"]')).to_have_text(\"Total: $32.39\")",
    "Check the final amount including tax. For this demo example, $29.99 plus $2.40 is $32.39. Recheck prices if the public catalog changes."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Finish a demo order",
  "pic": "finish",
  "manual": "Use the same invented checkout details and press Finish on SauceDemo. This store is a sandbox. Do not perform these steps on a real merchant.",
  "concept": "An end-to-end test follows a user goal through several screens. A successful checkout needs evidence after Finish. A button click only proves the action was possible.",
  "watch": "The thank-you message appears. No money or real order is involved.",
  "edit": "Insert a check for the total before Finish if you removed it. Then change the first name from Sam to Kim.",
  "answer": "The order still completes with a different valid first name. The amount stays the same.",
  "sel": "Both Selenium and Playwright need an explicit business outcome. Playwright can wait for the final message directly.",
  "q": "What belongs in a smoke test?",
  "a": "A short, critical journey with reliable preconditions and a clear outcome, such as one demo order.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_17(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    add = page.locator(\"#add-to-cart-sauce-labs-backpack\")",
    "A CSS selector is an address in the page structure. # means id. Copy the id from Inspect, then put # before it inside quotes. This identifies the backpack button among six similar buttons."
   ],
   [
    "    add.click()",
    "Click only the backpack button. Wait for a separate check to confirm what changed."
   ],
   [
    "    badge = page.locator('[data-test=\"shopping-cart-badge\"]')",
    "Square brackets match an HTML attribute. We choose the element whose data-test value is shopping-cart-badge. The outer single quotes let us keep double quotes around the value."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ],
   [
    "    page.locator('[data-test=\"shopping-cart-link\"]').click()",
    "The cart icon changes its accessible name when the count changes. Its data-test attribute stays the same. Click the element carrying that attribute."
   ],
   [
    "    expect(page.get_by_text(\"Sauce Labs Backpack\", exact=True)).to_be_visible()",
    "Check the product name. A count alone cannot tell us whether we added the correct product."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Checkout\", exact=True).click()",
    "Click the button named Checkout. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    page.get_by_placeholder(\"First Name\").fill(\"Sam\")",
    "Locate the empty field by its First Name hint and enter Sam. This is invented practice data."
   ],
   [
    "    page.get_by_placeholder(\"Last Name\").fill(\"Lee\")",
    "Locate the empty field by its Last Name hint and enter Lee. This is invented practice data."
   ],
   [
    "    page.get_by_placeholder(\"Zip/Postal Code\").fill(\"12345\")",
    "Locate the empty field by its Zip/Postal Code hint and enter 12345. This is invented practice data."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Continue\", exact=True).click()",
    "Click the button named Continue. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    expect(page.locator('[data-test=\"total-label\"]')).to_have_text(\"Total: $32.39\")",
    "Check the final amount including tax. For this demo example, $29.99 plus $2.40 is $32.39. Recheck prices if the public catalog changes."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Finish\", exact=True).click()",
    "Click the button named Finish. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    expect(page.get_by_text(\"Thank you for your order!\", exact=True)).to_be_visible()",
    "Verify the final acknowledgement. A click alone would also pass if the store showed an error afterwards."
   ]
  ],
  "doc": "locators"
 },
 {
  "name": "Browser, context and two tabs",
  "pic": "products",
  "manual": "Log in, then open the catalog URL in a second tab in the same browser profile. Notice whether you need to sign in again.",
  "concept": "Browser means Chromium. A browser context is a separate profile-like session. A page is a tab. Tabs in one context can share cookies and same-origin local storage. Each tab still has its own document.",
  "watch": "A second tab in the same context can reach Products. This checks access, not automatic cart synchronization.",
  "edit": "Open the cart URL in the second tab and check the words Your Cart instead.",
  "answer": "Use https://www.saucedemo.com/cart.html and replace Products in the last check with Your Cart. The original tab stays on Products.",
  "sel": "Selenium switches the current window handle. Playwright lets you use page and second directly.",
  "q": "Will two tabs always show the same cart immediately?",
  "a": "No. It depends on what the site saves and when the second tab reads or updates it.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_18(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    second = page.context.new_page()",
    "Read the current tab’s context. Ask it for another page. Keep the new tab under the name second."
   ],
   [
    "    second.goto(\"https://www.saucedemo.com/inventory.html\")",
    "Open the protected catalog in the new tab, using the same session."
   ],
   [
    "    expect(second.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Check the second tab explicitly. Checking page would only retest the original login."
   ]
  ],
  "doc": "pages"
 },
 {
  "name": "Separate two users safely",
  "pic": "login",
  "manual": "Compare a signed-in regular window with a new private window. Use the login URL for the new visitor.",
  "concept": "Different contexts start with separate browser storage. Use this when a shopper is signed in and a guest is browsing at the same time. Close any extra context you create yourself.",
  "watch": "The guest sees Login. The original user still sees Products.",
  "edit": "Change the guest check to look for Products instead of Login.",
  "answer": "The guest did not log in. Restore the Login button check and keep the final assertion on page.",
  "sel": "Independent Selenium sessions usually use distinct drivers. Playwright can create isolated contexts in one browser.",
  "q": "What does a context fail to isolate?",
  "a": "Server data. Two contexts logged in as the same account could still modify the same backend records.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_19(page, browser):",
    "Request the usual page and also the browser fixture. The comma separates these two inputs."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    guest = browser.new_context()",
    "pytest provides browser here. Create a separate session with no copied login data."
   ],
   [
    "    try:",
    "Begin a block whose cleanup must happen even if a check fails. Add four more spaces under try."
   ],
   [
    "        other = guest.new_page()",
    "Open the first tab inside the guest context."
   ],
   [
    "        other.goto(\"https://www.saucedemo.com/\")",
    "Open the public login screen as the guest."
   ],
   [
    "        expect(other.get_by_role(\"button\", name=\"Login\")).to_be_visible()",
    "Check the guest can see the login button."
   ],
   [
    "    finally:",
    "Return to the indentation of try. Python always runs the cleanup below."
   ],
   [
    "        guest.close()",
    "Close all tabs in the guest context. pytest handles its own original tab."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ]
  ],
  "doc": "browser-contexts"
 },
 {
  "name": "Reusable Python functions",
  "pic": "products",
  "manual": "Count how often we have repeated the login steps.",
  "concept": "A function gives repeated steps a name. A parameter receives a value from the caller. Keep the test focused on what follows login.",
  "watch": "The helper logs in once. The test checks six names.",
  "edit": "Rename log_in to open_catalog in both places.",
  "answer": "Both names must match. Only the test itself starts with test_.",
  "sel": "Pass a Selenium driver or a Playwright page to a helper explicitly.",
  "q": "When should you extract a helper?",
  "a": "When a sequence repeats and a clear name makes the test easier to read.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def log_in(page):",
    "Define a reusable recipe. Its name does not start with test_, so pytest will not run it independently."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "def test_day_20(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    log_in(page)",
    "Call the helper above with this test’s tab. Python runs its body and returns here."
   ],
   [
    "    names = page.locator('[data-test=\"inventory-item-name\"]')",
    "Find every element carrying data-test=\"inventory-item-name\". The square brackets mean match an attribute. Save that description as names."
   ],
   [
    "    expect(names).to_have_count(6)",
    "Wait for 6 matching elements. This is a count, so use a number without quotes. Zero means no matching element remains."
   ]
  ],
  "doc": "pom"
 },
 {
  "name": "pytest fixtures · prepare a test",
  "pic": "products",
  "manual": "Find the common starting point for sorting and cart tests. Both need the catalog.",
  "concept": "A fixture is a named provider. pytest sees catalog in the test parameters, runs the setup and supplies the returned tab. page is a fixture too.",
  "watch": "A signed-in tab reaches the expected address.",
  "edit": "Change only the test parameter to catalogue.",
  "answer": "pytest reports a missing fixture. Restore catalog to match the provider.",
  "sel": "pytest fixtures work with Selenium too. Playwright supplies page, context and browser for you.",
  "q": "Where should shared fixtures live?",
  "a": "In conftest.py in the test folder or an ancestor. Keep each fixture focused.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "import pytest",
    "Bring in the pytest tool so we can use its decorators. A decorator is an instruction on the line above a function."
   ],
   [
    "@pytest.fixture",
    "The @ line registers the next function as a setup provider. pytest looks up fixtures by name."
   ],
   [
    "def catalog(page):",
    "Receive the page fixture and prepare a signed-in tab."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    return page",
    "Give the prepared tab to the test. return ends this setup function."
   ],
   [
    "def test_day_21(catalog):",
    "pytest sees catalog and runs its setup before entering this body. You do not call catalog() yourself."
   ],
   [
    "    expect(catalog).to_have_url(\"https://www.saucedemo.com/inventory.html\")",
    "catalog is the page returned by the fixture. Verify its address after setup."
   ]
  ],
  "doc": "test-runners"
 },
 {
  "name": "One test with multiple inputs",
  "pic": "user",
  "manual": "Try the Username box with two public demo names. Check typing only.",
  "concept": "Parameterization repeats a test with a different input. Square brackets hold a Python list. Each quoted item here is one input.",
  "watch": "Two tests pass with a fresh tab each.",
  "edit": "Add \"problem_user\" after a comma inside the list.",
  "answer": "Three tests now check the input value. They do not prove login succeeds.",
  "sel": "Selenium Python and Playwright Python both support pytest parameters.",
  "q": "Why use parameters instead of a loop?",
  "a": "Each row gets an independent result and can be rerun by name.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "import pytest",
    "Bring in the pytest tool so we can use its decorators. A decorator is an instruction on the line above a function."
   ],
   [
    "@pytest.mark.parametrize(\"account\", [\"standard_user\", \"locked_out_user\"])",
    "The first string names a test parameter. Run the test once per list entry."
   ],
   [
    "def test_day_22(page, account):",
    "page comes from the plugin. account comes from the list above."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(account)",
    "account receives the current row. Do not put quotes around the variable."
   ],
   [
    "    expect(user).to_have_value(account)",
    "Compare the box with the current input."
   ]
  ],
  "doc": "test-runners"
 },
 {
  "name": "Page Object Model from scratch",
  "pic": "error",
  "manual": "Return to Day 4. Separate submitting the empty form from checking the validation rule.",
  "concept": "A page object gives repeated operations a name. Put selectors and actions in the object. Let the test describe success.",
  "watch": "A short test calls the page object and verifies the username error.",
  "edit": "Rename submit_empty to send_blank_form in both places.",
  "answer": "Behavior stays the same. Changing structure without changing behavior is a refactor.",
  "sel": "The Selenium Page Object Model carries over. Store locators instead of cached elements.",
  "q": "Which files would you create?",
  "a": "Use pages/login_page.py for the class and tests/test_login.py for the test. Import LoginPage into the test.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "class LoginPage:",
    "A class is a blueprint. Group one screen’s actions under this name."
   ],
   [
    "    def __init__(self, page):",
    "Python calls this when we create a LoginPage. self names the new object."
   ],
   [
    "        self.page = page",
    "Remember the supplied tab on the object."
   ],
   [
    "        self.login = page.get_by_role(\"button\", name=\"Login\")",
    "Keep the locator here. If the button changes, edit one place."
   ],
   [
    "    def submit_empty(self):",
    "Define an action on this object. It needs only self."
   ],
   [
    "        self.page.goto(\"https://www.saucedemo.com/\")",
    "Open the store in the remembered tab."
   ],
   [
    "        self.login.click()",
    "Use the saved locator. Playwright resolves it against the current page."
   ],
   [
    "def test_day_23(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    screen = LoginPage(page)",
    "Create one object around this tab. Python calls __init__ automatically."
   ],
   [
    "    screen.submit_empty()",
    "Run the grouped action on the remembered tab."
   ],
   [
    "    expect(page.get_by_text(\"Username is required\", exact=False)).to_be_visible()",
    "Read the inside first. get_by_text looks for those words within the longer error. exact=False allows a partial match. The outside checks that the message appears."
   ]
  ],
  "doc": "pom"
 },
 {
  "name": "Network basics · check a response",
  "pic": "brand",
  "manual": "Open DevTools, choose Network and reload. Select the document request and find Status Code under Headers.",
  "concept": "The browser requests an address. The server replies with a status and content. A 200 means the document arrived successfully. Its scripts could still fail.",
  "watch": "The main document returns 200 and Login becomes visible.",
  "edit": "Replace 200 with 404.",
  "answer": "The document was found. Restore 200.",
  "sel": "Playwright goto returns a navigation response. Selenium driver.get does not return a response object.",
  "q": "Does HTTP 200 prove login works?",
  "a": "No. Check the controls and the outcome of a login separately.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_24(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    response = page.goto(\"https://www.saucedemo.com/\")",
    "Save the response while opening the site."
   ],
   [
    "    assert response is not None",
    "Python assert fails if the condition is false. None means there is no response object."
   ],
   [
    "    assert response.status == 200",
    "Two equals signs compare values. One stores a value. HTTP status is a number."
   ],
   [
    "    button = page.get_by_role(\"button\", name=\"Login\")",
    "Store a locator in button. The first input says what kind of control to look for. The comma separates inputs. name= gives the accessible name, here Login. No click has happened."
   ],
   [
    "    expect(button).to_be_visible()",
    "Ask whether the Login control becomes visible. Empty parentheses mean no extra input. A visible button can still be disabled."
   ]
  ],
  "doc": "network"
 },
 {
  "name": "HTTP checks without a browser",
  "pic": "brand",
  "manual": "Compare the Network document response with the rendered login screen. They can differ after JavaScript runs.",
  "concept": "Playwright can make a read-only request directly. We use the public document URL to check availability.",
  "watch": "A GET request returns HTML. No browser screenshot is expected in this test.",
  "edit": "Change text/html to application/json.",
  "answer": "The entry page serves HTML. Restore text/html.",
  "sel": "Selenium users often add requests for HTTP checks. Playwright provides context.request.",
  "q": "When is a request-only test insufficient?",
  "a": "When you need to prove the controls render or interactions work.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_25(context):",
    "Ask for a browser context. Its request property makes HTTP calls without opening a tab. The pytest argument named request alone is a different object."
   ],
   [
    "    response = context.request.get(\"https://www.saucedemo.com/\")",
    "GET reads the public document without opening a tab."
   ],
   [
    "    expect(response).to_be_ok()",
    "Check for a status from 200 through 299."
   ],
   [
    "    assert \"text/html\" in response.headers[\"content-type\"]",
    "Look up a header by key. The word in checks whether its value contains text/html, allowing a charset suffix."
   ]
  ],
  "doc": "api-testing"
 },
 {
  "name": "Intercept a network response",
  "pic": "brand",
  "manual": "First open the real store. Then see how a single test tab can receive a controlled failure.",
  "concept": "A route intercepts a matching browser request. This exercise deliberately supplies a 503 response. It proves our interception works, not how the store handles an outage.",
  "watch": "The test tab shows Maintenance. Other tabs still reach the public site.",
  "edit": "Change Maintenance to Back soon in both lines.",
  "answer": "The replacement body and expected words must agree.",
  "sel": "Selenium setups often use a proxy or network tools. Playwright has page.route.",
  "q": "When should you use a mock?",
  "a": "For controlled edge cases alongside genuine smoke tests. Keep them clearly labeled.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def unavailable(route):",
    "Define a handler that gets one intercepted request."
   ],
   [
    "    route.fulfill(status=503, content_type=\"text/html\", body=\"Maintenance\")",
    "Answer this request with a chosen status, content type and body. The actual server is unchanged."
   ],
   [
    "def test_day_26(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.route(\"https://www.saucedemo.com/\", unavailable)",
    "Register the function before navigating. Pass its name without () so Playwright can call it later."
   ],
   [
    "    response = page.goto(\"https://www.saucedemo.com/\")",
    "This navigation receives the intercepted response."
   ],
   [
    "    assert response.status == 503",
    "Confirm the simulated unavailable status."
   ],
   [
    "    expect(page.get_by_text(\"Maintenance\")).to_be_visible()",
    "Check the response text we supplied."
   ]
  ],
  "doc": "mock"
 },
 {
  "name": "Debug a failure with evidence",
  "pic": "login",
  "manual": "Inspect Login. Capture what the screen actually shows before changing anything.",
  "concept": "Read a failure in order. Find the line, the expected result and the actual page. Compare the screenshot with Inspect. Longer waits cannot fix spelling errors.",
  "watch": "The example passes and records the login screen.",
  "edit": "Change Login to Loginn. Inspect the last image, line number and error.",
  "answer": "Remove the extra n. Your test had a typo. A bug report should include steps, expected, actual and sanitized evidence.",
  "sel": "Selenium save_screenshot and Playwright screenshot both capture a page. Traces also record actions and snapshots.",
  "q": "How do you keep traces in a project?",
  "a": "Run python -m pytest --tracing retain-on-failure. Open a saved trace with python -m playwright show-trace followed by its path. Review sensitive content before sharing.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_27(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    page.screenshot(path=\"login.png\")",
    "Save a picture in the temporary test folder. Use the editor replay to review the page after the folder is removed."
   ],
   [
    "    button = page.get_by_role(\"button\", name=\"Login\")",
    "Store a locator in button. The first input says what kind of control to look for. The comma separates inputs. name= gives the accessible name, here Login. No click has happened."
   ],
   [
    "    expect(button).to_be_visible(timeout=3000)",
    "Wait at most 3000 milliseconds, or three seconds. The check can pass sooner."
   ]
  ],
  "doc": "trace-viewer"
 },
 {
  "name": "Screen sizes and CI",
  "pic": "products",
  "manual": "Narrow the store window. Can you still reach a product and add it?",
  "concept": "A viewport is the page’s visible area in CSS pixels. CI runs tests on a clean machine after a code change. Start with one focused smoke check.",
  "watch": "The backpack can be added at 390 by 844. This is a narrow Chromium viewport, not a physical phone.",
  "edit": "Change width to 1280 and height to 800.",
  "answer": "The same product should remain usable at desktop size. Record both dimensions.",
  "sel": "Selenium set_window_size changes the browser window. Playwright set_viewport_size controls the page viewport.",
  "q": "What are the steps in CI?",
  "a": "Check out code, set up Python, install dependencies and Chromium, run pytest and retain failure artifacts.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_28(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.set_viewport_size({\"width\": 390, \"height\": 844})",
    "Curly braces form a Python dictionary. Each key maps to a number of pixels. Set size before visiting."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    add = page.locator(\"#add-to-cart-sauce-labs-backpack\")",
    "A CSS selector is an address in the page structure. # means id. Copy the id from Inspect, then put # before it inside quotes. This identifies the backpack button among six similar buttons."
   ],
   [
    "    add.click()",
    "Click only the backpack button. Wait for a separate check to confirm what changed."
   ],
   [
    "    badge = page.locator('[data-test=\"shopping-cart-badge\"]')",
    "Square brackets match an HTML attribute. We choose the element whose data-test value is shopping-cart-badge. The outer single quotes let us keep double quotes around the value."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ]
  ],
  "doc": "ci"
 },
 {
  "name": "Organize a real test project",
  "pic": "add",
  "manual": "Separate getting to the catalog, choosing a product and checking the result. These are setup, action and assertion.",
  "concept": "Start with tests, pages and conftest.py. Put setup in a fixture and a repeated action in a helper. Keep the expected quantity in the test for reviewers.",
  "watch": "A prepared catalog and a product helper add the bike light. The badge shows 1.",
  "edit": "Pass Sauce Labs Backpack instead of Sauce Labs Bike Light.",
  "answer": "The helper works with either unique name. Check the cart product for stronger coverage.",
  "sel": "Keep existing setup patterns. Replace driver-specific actions inside the helpers.",
  "q": "How do you keep parallel runs independent?",
  "a": "Use separate contexts and unique server data. Never share order files. Use parallelism only in environments that permit it.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "import pytest",
    "Bring in the pytest tool so we can use its decorators. A decorator is an instruction on the line above a function."
   ],
   [
    "@pytest.fixture",
    "The @ line registers the next function as a setup provider. pytest looks up fixtures by name."
   ],
   [
    "def catalog(page):",
    "Receive the page fixture and prepare a signed-in tab."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    return page",
    "Give the prepared tab to the test. return ends this setup function."
   ],
   [
    "def choose(page, product):",
    "Define a reusable helper with two inputs."
   ],
   [
    "    cards = page.locator('[data-test=\"inventory-item\"]')",
    "Find every element carrying data-test=\"inventory-item\". The square brackets mean match an attribute. Save that description as cards."
   ],
   [
    "    card = cards.filter(has_text=product)",
    "Use the product parameter instead of a fixed name."
   ],
   [
    "    card.get_by_role(\"button\", name=\"Add to cart\").click()",
    "Click inside that card only."
   ],
   [
    "def test_day_29(catalog):",
    "pytest supplies the catalog fixture before the test begins."
   ],
   [
    "    choose(catalog, \"Sauce Labs Bike Light\")",
    "Pass the prepared page and product name into the helper."
   ],
   [
    "    badge = catalog.locator('[data-test=\"shopping-cart-badge\"]')",
    "Find the cart badge in the prepared tab."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ]
  ],
  "doc": "pom"
 },
 {
  "name": "Capstone · explain your checkout test",
  "pic": "finish",
  "manual": "Read the requirement. A standard shopper can buy one backpack at the listed price and see confirmation. Walk through it once. Review the full solution below.",
  "concept": "This is a guided rehearsal. Keep missing fields, restricted users and removal in separate tests. Record your actual observations and describe this as a practice project in interviews.",
  "watch": "The test checks the product, total and confirmation. Save the Python file and notes as portfolio evidence.",
  "edit": "Rebuild login using the Day 20 helper. Run again and compare.",
  "answer": "Move login into def log_in(page), then call log_in(page) before the cart steps. Download the project for an example.",
  "sel": "Migrate by user goal. Compare each assertion and its evidence before retiring an older Selenium test.",
  "q": "How would you present this in an interview?",
  "a": "Explain the public demo, how you scoped a repeated button, a failure you reproduced and the check that proved your fix. Separate personal projects from employer experience.",
  "rows": [
   [
    "from playwright.sync_api import expect",
    "Read it as “from Playwright’s step-by-step Python tools, bring in expect”. This makes the name expect available for checks. It does not open a browser."
   ],
   [
    "def test_day_30(page):",
    "def starts a named group of instructions. pytest looks for names beginning with test_. It supplies the page tab. The colon starts the body. Indent each step below with four spaces."
   ],
   [
    "    page.goto(\"https://www.saucedemo.com/\")",
    "page is the tab supplied by pytest. The dot asks that tab to do something. goto opens the address between the quotes. The parentheses hold the input to goto."
   ],
   [
    "    user = page.get_by_placeholder(\"Username\")",
    "Username is the faint hint inside the empty box. get_by_placeholder uses that hint to describe the field. Save this locator as user."
   ],
   [
    "    user.fill(\"standard_user\")",
    "fill replaces the current field contents with the quoted text. Here we use a public demo account, never a personal login."
   ],
   [
    "    password = page.get_by_label(\"Password\")",
    "get_by_label looks up the field by its label. SauceDemo gives this field aria-label=\"Password\", a name that assistive tools can read."
   ],
   [
    "    password.fill(\"secret_sauce\")",
    "Enter the password published on the demo login page. Masked dots are normal. Never put a real password in an example."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Login\").click()",
    "Find the Login button by role and name, then click it. This is the two lines button = … and button.click() combined."
   ],
   [
    "    expect(page.get_by_text(\"Products\", exact=True)).to_be_visible()",
    "Find the complete visible word Products. exact=True keeps a longer phrase from matching. Wait until this sign of successful login is visible."
   ],
   [
    "    cards = page.locator('[data-test=\"inventory-item\"]')",
    "Find every element carrying data-test=\"inventory-item\". The square brackets mean match an attribute. Save that description as cards."
   ],
   [
    "    pack = cards.filter(has_text=\"Sauce Labs Backpack\")",
    "filter keeps only cards containing these words. has_text is a named input, like name in get_by_role."
   ],
   [
    "    expect(pack).to_have_count(1)",
    "Wait for 1 matching elements. This is a count, so use a number without quotes. Zero means no matching element remains."
   ],
   [
    "    pack.get_by_role(\"button\", name=\"Add to cart\").click()",
    "Search within pack instead of the whole page. Only the backpack button should match."
   ],
   [
    "    badge = page.locator('[data-test=\"shopping-cart-badge\"]')",
    "Square brackets match an HTML attribute. We choose the element whose data-test value is shopping-cart-badge. The outer single quotes let us keep double quotes around the value."
   ],
   [
    "    expect(badge).to_have_text(\"1\")",
    "Read the badge as visible text. \"1\" is a string, while 1 without quotes is a number. Wait for exactly one item to be displayed."
   ],
   [
    "    page.locator('[data-test=\"shopping-cart-link\"]').click()",
    "The cart icon changes its accessible name when the count changes. Its data-test attribute stays the same. Click the element carrying that attribute."
   ],
   [
    "    expect(page.get_by_text(\"Sauce Labs Backpack\", exact=True)).to_be_visible()",
    "Check the product name. A count alone cannot tell us whether we added the correct product."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Checkout\", exact=True).click()",
    "Click the button named Checkout. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    page.get_by_placeholder(\"First Name\").fill(\"Sam\")",
    "Locate the empty field by its First Name hint and enter Sam. This is invented practice data."
   ],
   [
    "    page.get_by_placeholder(\"Last Name\").fill(\"Lee\")",
    "Locate the empty field by its Last Name hint and enter Lee. This is invented practice data."
   ],
   [
    "    page.get_by_placeholder(\"Zip/Postal Code\").fill(\"12345\")",
    "Locate the empty field by its Zip/Postal Code hint and enter 12345. This is invented practice data."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Continue\", exact=True).click()",
    "Click the button named Continue. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    expect(page.locator('[data-test=\"total-label\"]')).to_have_text(\"Total: $32.39\")",
    "Check the final amount including tax. For this demo example, $29.99 plus $2.40 is $32.39. Recheck prices if the public catalog changes."
   ],
   [
    "    page.get_by_role(\"button\", name=\"Finish\", exact=True).click()",
    "Click the button named Finish. exact=True prevents a longer name containing the same words from matching."
   ],
   [
    "    expect(page.get_by_text(\"Thank you for your order!\", exact=True)).to_be_visible()",
    "Verify the final acknowledgement. A click alone would also pass if the store showed an error afterwards."
   ]
  ],
  "doc": "best-practices"
 }
]
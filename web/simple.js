const easy=`Think of a test as giving a robot a tiny job. Open a shop. Read the name on the tab. Tell me if it says Fieldshop.|📂 Open folder|🤖 Run test|✅ Check title
A function is a recipe. Give it a number and it hands you back a label. A test compares that label with the one you wanted.|🔢 Number 2|🧑‍🍳 Recipe|🏷️ Cart (2)
Imagine a building with private rooms. Each room has its own keys. Two tabs in the same room can use the same keys.|🏢 Browser|🚪 Context|📑 Pages
Tell a friend to press the button called Add to cart. That description is a locator. It still works if the button moves.|👀 Find|🔘 Add to cart|👆 Click
You order food. The waiter takes your order immediately, but the meal takes time. Wait until the plate arrives.|👆 Click|⏳ Updating|🛒 Cart (1)
Fill a form just like a shopper. Leave out one thing at a time to learn which rule stopped you.|✉️ Email|☑️ Agree|📦 Order
One click adds one bag. Count the bags after three clicks. Seeing a cart alone proves very little.|🛍️ Add|🛍️ Add|🛒 Count 2
A frame is a small window inside your window. A popup is a new window beside it.|🪟 Shop|🖼️ Gift box|📑 Help tab
A receipt is a file. Catch it when it arrives, save it somewhere safe and read what it says.|📥 Catch|📂 Save|📄 Read
A trace is like a recording you can step through. Find the first moment things went wrong.|🔴 Record|🔎 Inspect|🛠️ Fix
A fixture prepares the desk before each student arrives. Each test gets a clean shop ready to use.|🧽 Prepare|🧪 Test|🧹 Clean up
Give the robot a short instruction called add. Keep the details of which button to press in one place.|📝 Test|🧰 Shop.add()|🔘 Button
Use the same recipe with different ingredients. Each row gets its own pass or fail result.|📋 Rows|🧪 One recipe|📊 Results
A URL is the shop address. A marker is a sticker that helps you pick which tests to run.|🏠 Address|🏷️ Smoke|▶️ Run
Treat the project like a toolbox. Group tools by their job so another person can find them.|📁 Tests|🧰 Actions|🏪 Shop
A website can remember you with a pass. A copied pass may let someone in, so protect it like a key.|🔑 Sign in|💾 Save state|🚪 Reopen
The website has a counter behind the scenes. Ask it directly whether a bag is available.|📨 Request|🏪 Server|📩 Answer
Pretend the warehouse says it is empty. Check that the shopper sees Sold out.|🎭 Pretend|📭 No stock|💬 Sold out
The warehouse phone line is busy. Show a useful message and let the shopper try again.|🚧 Outage|🔁 Retry|📦 Success
Two shoppers should have separate pockets. A cookie in one pocket should stay there.|🧑 Buyer|🚪 Separate rooms|👤 Guest
Write your change on a separate copy. Show the differences to a teammate before combining them.|🌿 Branch|💾 Commit|👀 Review
A second computer runs your tests when you share a change. Give it every setup step.|📦 Install|🧪 Test|📊 Report
Open the same shop in different browsers. Make the same purchase and compare results.|🌐 Chromium|🦊 Firefox|🧭 WebKit
Two helpers can share the work. Give each their own paper so they cannot overwrite answers.|📋 Suite|👥 Workers|⏱️ Compare
A test that sometimes fails needs a detective. Keep evidence before trying again.|🎲 Unstable|🔍 Find cause|🧪 Repeat
Ask what could hurt a shopper most. Start there. Write down exactly what a correct result looks like.|💬 Ask|⚠️ Rank risk|📝 Plan
Translate one old test into the new tool. Keep the same promise to the shopper.|📜 Selenium|🔄 Translate|🎭 Playwright
A release review tells the team what works, what broke and what you still do not know.|🧪 Run|📋 Evidence|🚦 Decide
Explain one test out loud. Show the exact code. Say what problem it catches.|🎤 Explain|💻 Show|🧠 Reflect
Tell your own story. Show the work you built and explain one hard problem you solved.|🧑 Experience|🖥️ Demo|🚀 Next step`.split("\n").map(s=>s.split("|"))
const checks=[
["What runs the tests in this project?","pytest","The ZIP file","pytest finds test functions and reports their results."],
["Which check waits for the cart to update?","A saved string","expect(locator).to_have_text(…)","The expectation reads the locator again until it matches or times out."],
["Where should repeated selectors live?","In a focused page object","In every test","A single selector change can then fix several scenarios."],
["Does a mocked Sold out result prove the stock server works?","Yes","No","The mock supplied the answer. Check the server separately."],
["What should you keep before rerunning a failure?","The trace and run details","Only the final passing result","A rerun may replace your original evidence."],
["What makes an interview answer credible?","Claiming a migration you only planned","Showing a test and its actual result","Use the work you can demonstrate and explain its limits."]]


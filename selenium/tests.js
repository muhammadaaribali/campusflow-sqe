// Selenium tests for CampusFlow: TC-02, TC-08 and TC-09 from Task 1.
// Before running: start the backend and frontend, and make sure the TC-01 account exists.
const { Builder, By, until } = require("selenium-webdriver")
const chrome = require("selenium-webdriver/chrome")
const assert = require("node:assert")
const fs = require("node:fs")
const path = require("node:path")

const BASE_URL = "http://127.0.0.1:5173"
const WAIT = 10000 // longest time to wait for something to appear (milliseconds)
const RESULTS = path.join(__dirname, "results")

// Waits until an element is on the page and visible, then returns it
async function find(driver, locator) {
  const element = await driver.wait(until.elementLocated(locator), WAIT)
  await driver.wait(until.elementIsVisible(element), WAIT)
  return element
}

async function type(driver, id, text) {
  const field = await find(driver, By.id(id))
  await field.sendKeys(text)
}

async function clickButton(driver, label) {
  const button = await find(driver, By.xpath(`//button[normalize-space()='${label}']`))
  await button.click()
}

async function logIn(driver, email, password) {
  await driver.get(`${BASE_URL}/login`)
  await type(driver, "email", email)
  await type(driver, "password", password)
  await clickButton(driver, "Log in")
}

const tests = [
  {
    id: "TC-02",
    name: "Register with an invalid email (negative)",
    async run(driver) {
      await driver.get(`${BASE_URL}/register`)
      await type(driver, "name", "Ali")
      await type(driver, "email", "student@example")
      await type(driver, "password", "Pass1234")
      await clickButton(driver, "Create account")

      const error = await find(driver, By.css("[role='alert']"))
      assert.strictEqual(await error.getText(), "Please enter a valid email address")
      assert.ok((await driver.getCurrentUrl()).endsWith("/register"))
    },
  },
  {
    id: "TC-08",
    name: "Log in with a wrong password (negative)",
    async run(driver) {
      await logIn(driver, "test.user@example.com", "WrongPass99")

      const error = await find(driver, By.css("[role='alert']"))
      assert.strictEqual(await error.getText(), "Invalid email or password")
      assert.ok((await driver.getCurrentUrl()).endsWith("/login"))
    },
  },
  {
    id: "TC-09",
    name: "Log in with correct details (positive)",
    async run(driver) {
      await logIn(driver, "test.user@example.com", "Pass1234")

      await driver.wait(until.urlContains("/dashboard"), WAIT)
      const greeting = await find(driver, By.css("main h1 + p"))
      await driver.wait(until.elementTextContains(greeting, ", Test."), WAIT)
      assert.ok((await greeting.getText()).includes(", Test."))
    },
  },
]

async function main() {
  fs.mkdirSync(RESULTS, { recursive: true })
  const log = []
  const write = (line) => {
    console.log(line)
    log.push(line)
  }

  const options = new chrome.Options().addArguments("--window-size=800,760")
  // Stop Chrome's password pop-ups from covering the page
  options.setUserPreferences({ credentials_enable_service: false, "profile.password_manager_leak_detection": false })
  if (process.env.HEADLESS) options.addArguments("--headless=new")

  const driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build()
  let passed = 0

  try {
    write(`CampusFlow Selenium tests - ${new Date().toLocaleString()}`)
    for (const test of tests) {
      // Start every test logged out
      await driver.get(`${BASE_URL}/login`)
      await driver.executeScript("localStorage.clear()")

      try {
        await test.run(driver)
        passed++
        write(`PASS  ${test.id}  ${test.name}`)
      } catch (error) {
        write(`FAIL  ${test.id}  ${test.name}: ${error.message}`)
      }

      const image = await driver.takeScreenshot()
      fs.writeFileSync(path.join(RESULTS, `${test.id}.png`), image, "base64")
    }
    write(`Total: ${tests.length}, Passed: ${passed}, Failed: ${tests.length - passed}`)
  } finally {
    await driver.quit()
    fs.writeFileSync(path.join(RESULTS, "test-results.log"), log.join("\n") + "\n")
  }

  process.exitCode = passed === tests.length ? 0 : 1
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})

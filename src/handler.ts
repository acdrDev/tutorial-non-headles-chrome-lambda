import puppeteer from "puppeteer-core"
import startXvfb from "./startXvfb"

export const handler = async (event: any, context: any) => {
  try {
    await startXvfb()
    
    const browser = await puppeteer.launch({
      headless: false,
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage", 
        "--no-zygote",
        "--disable-gpu",
      ],
      executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || ''
    })
  
    const pages = await browser.pages()
    const page = pages[0] || await browser.newPage()
  
    await page.goto("https://youtube.com", { waitUntil: "domcontentloaded" })
  
    const pageContent = await page.content()
    
    console.log("Page Content :::::", pageContent)
  } catch (error) {
    console.error(error)
    return { statusCode: 500, message: "" }
  }
  return { statusCode: 200, message: "" }
}

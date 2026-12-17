import type { Test } from '@lvce-editor/test-with-playwright'

// manual accessibility tests

// title bar
// nvda says: "File, sub menu, one of eight, expanded"
// windows narrator says: "File, Menu Item, expanded, one of eight"
// orca says: "File expanded, opens menu, expanded" ❌

// menu item "New Window"
// nvda says: "New window, two of six"
// windows narrator says: "New Window, menu item, two of siz"
// orca says: "new window"

// menu item "Open Recent"
// nvda says: "Open recent, sub menu, five of six"
// windows narrator says: "Open recent, menu item, expanded, five of six"
// orca says: "Open recent collapsed, opens menu"

// sub menu item "Clear Recently Opened"
// nvda says: "Clear recently opened, four of four"
// windows narrator says: "Clear recently opened, menu item, four of four"
// orca says: "Clear recently opened"

export const name = 'title-bar-accessibility'

// Checking the spoken menu output requires NVDA, Narrator, or Orca and manual confirmation.
export const skip = true

export const test: Test = async ({ Command, expect, FileSystem, Locator }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/test.txt`, 'div')

  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', tmpDir)

  const titleBar = Locator('#TitleBar')
  await expect(titleBar).toHaveAttribute('role', 'contentinfo')
  const titleBarMenuBar = Locator('#TitleBarMenu')
  await expect(titleBarMenuBar).toHaveAttribute('role', 'menubar')
  const menuItemFile = titleBarMenuBar.locator('.TitleBarTopLevelEntry[data-id="file"]')
  await expect(menuItemFile).toHaveAttribute('tabindex', '-1')
  await expect(menuItemFile).toHaveAttribute('aria-haspopup', 'true')
  await expect(menuItemFile).toHaveAttribute('aria-expanded', 'false')
  await expect(menuItemFile).toHaveAttribute('role', 'menuitem')
  // await menuItemFile.click()

  await expect(menuItemFile).toHaveAttribute('aria-expanded', 'true')

  const menu = Locator('.Menu')
  await expect(menu).toHaveCount(1)

  const menuItemNewWindow = Locator('#Menu-0 .MenuItem', { hasText: 'New Window' })
  await menuItemNewWindow.hover()
  await expect(menuItemNewWindow).toHaveClass('Focused')

  const menuItemOpenRecent = Locator('#Menu-0 .MenuItem', { hasText: 'Open Recent' })
  await menuItemOpenRecent.hover()
  await expect(menuItemOpenRecent).toHaveClass('Focused')

  await expect(menu).toHaveCount(2)
  await expect(menuItemOpenRecent).toHaveAttribute('aria-expanded', 'true')
  await expect(menuItemOpenRecent).toHaveAttribute('aria-owns', 'Menu-1')

  const subMenuItemClearRecentlyOpened = Locator('#Menu-1 .MenuItem', { hasText: 'Clear Recently Opened' })
  await subMenuItemClearRecentlyOpened.hover()

  const menuItemExit = Locator('#Menu-0 .MenuItem', { hasText: 'Exit' })
  await menuItemExit.hover()

  await expect(menu).toHaveCount(1)
  await expect(menuItemExit).toBeFocused()
  // await expect(menuItemOpenRecent).toHaveAttribute('aria-expanded', 'false') // TODO
}

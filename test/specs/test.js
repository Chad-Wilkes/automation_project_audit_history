import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.js'
import ExpectPage from '../pageobjects/expect.js'
import {TEST_USER, TEST_PASS} from '../pageobjects/creds.js'
//import CaseDataPage from '../pageobjects/casedata.page.js'

describe('My Login application', () => {
    it('should login with valid credentials and navigate to audit history', async () => {
    await LoginPage.open()
    await LoginPage.login(TEST_USER, TEST_PASS)
    await browser.pause(3000)
    await browser.refresh()
    await browser.pause(3000)
    await LoginPage.accountSettingsLink.click()
    await browser.pause(3000)
    await LoginPage.auditHistoryTab.click()
    await browser.pause(3000)
    await expect(ExpectPage.auditHistoryExpect).toBeExisting()
    await expect(ExpectPage.auditHistoryExpect).toHaveText(
        expect.stringContaining('Account Audit History'))
    })

    // it('should add check for empty string', async () => {
    //     await CaseDataPage.addCaseDataType('')
    //     await browser.pause(2000)
    //     await expect(CaseDataPage.btnAddCase).toBeDisabled()
    //     await browser.pause(2000)
    // })
})

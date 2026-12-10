import { $ } from '@wdio/globals'
import BasePage from './base.js';

class AuditHistoryPage extends BasePage {

    get expectedHeaders () {
        return ['When', 'Actor', 'Action', 'Object', 'Detail']
    }

    headerCell (headerName) {
        return $(`.fui-TableHeaderCell__button=${headerName}`)
    }

    get pdfViewer () {
        return $('span.fui-Tab__content=PDF')
    }

    async clickPdfViewer () {
        await this.pdfViewer.click()
    }

    get tableTab () {
        return $('span.fui-Tab__content=Table')
    }

    async clickTableTab () {
        await this.tableTab.click()
    }

    get closeAuditHistory () {
        return $('[data-testid="audit-history-dialog-close-button"]') 
    }

    async clickCloseAuditHistory () {
        await this.closeAuditHistory.click()
    }
}

export default new AuditHistoryPage();
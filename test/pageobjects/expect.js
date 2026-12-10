import { $ } from '@wdio/globals'
import BasePage from './base.js';

class ExpectPage extends BasePage {

    get auditHistoryExpect () {
        return $('div=Account Audit History')
    }

    headerCell (headerName) {
        return $(`.fui-TableHeaderCell__button=${headerName}`)
    }

    get pdfDownloadButton () {
        return $('[data-testid="audit-history-dialog-download-pdf-button"]')
    }

    get tableView () {
        return $('[role="tab"][value="table"]')
    }
}

export default new ExpectPage();

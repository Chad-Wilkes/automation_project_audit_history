import { $ } from '@wdio/globals'
import Page from './base.js';

class ExpectPage extends Page {
    get auditHistoryExpect () {
        return $('div=Account Audit History');
    }

}

export default new ExpectPage();

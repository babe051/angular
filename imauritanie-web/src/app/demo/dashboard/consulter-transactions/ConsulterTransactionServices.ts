import { HttpClient } from '@angular/common/http';
import { Service } from 'src/Services/Service';
import { URLS } from 'src/Constants/Constants';
import { Injectable, Output, EventEmitter } from '@angular/core'
import { Transaction } from 'src/Models/transaction';

@Injectable()
export class ConsulterTransactionsService {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

    static setTransaction(transaction: Transaction, displayTransaction: Transaction) {
        this.fire.emit({ "transaction": transaction, "displayTransaction": displayTransaction });
    }

    static getTransaction() {
        return this.fire
    }

}
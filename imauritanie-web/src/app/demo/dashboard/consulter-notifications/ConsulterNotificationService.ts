import { Injectable, Output, EventEmitter } from '@angular/core'
import { Notification } from 'src/Models/notification';
@Injectable()
export class ConsulterNotificationService {
    @Output() static fire: EventEmitter<any> = new EventEmitter();

    static getData() {
        return this.fire;
    }

    static setNotification(notif: Notification) {
        this.fire.emit({ "notification": notif })
    }
}
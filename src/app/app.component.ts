declare global {
  interface Window {
    electron: any;
  }
}

import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'electron-angular-app';

  ngOnInit() {
    // Register listener early
    this.listenForReply();
  }


  sendMessage(msg: string) {
    window.electron.send('ping', msg);
  }

  listenForReply() {
    window.electron.receive('pong', (response: string) => {
      console.log('Reply from Electron:', response);
    });
  }

}


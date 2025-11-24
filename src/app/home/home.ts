import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
logout() {
throw new Error('Method not implemented.');
}
  users = [
    { id: 1, name: 'Alice', avatar: 'https://i.pravatar.cc/150?img=1', lastMessage: 'See you tomorrow!', timestamp: '10:40 AM', unread: 2 },
    { id: 2, name: 'Bob', avatar: 'https://i.pravatar.cc/150?img=2', lastMessage: 'Sure, sounds good.', timestamp: '10:35 AM', unread: 0 },
    { id: 3, name: 'Charlie', avatar: 'https://i.pravatar.cc/150?img=3', lastMessage: 'Got it, thanks!', timestamp: 'Yesterday', unread: 0 },
    { id: 4, name: 'David', avatar: 'https://i.pravatar.cc/150?img=4', lastMessage: 'Can you send the file?', timestamp: 'Yesterday', unread: 1 },
    { id: 5, name: 'Eve', avatar: 'https://i.pravatar.cc/150?img=5', lastMessage: 'Happy Birthday! 🎉', timestamp: 'Sunday', unread: 0 },
    { id: 6, name: 'Frank', avatar: 'https://i.pravatar.cc/150?img=6', lastMessage: 'Let\'s catch up soon.', timestamp: 'Sunday', unread: 0 },
  ];

  selectedUser: any = this.users[0];
  
  messages = [
    { text: 'Hi there!', time: '10:30 AM', sender: 'user' },
    { text: 'Hello! How are you?', time: '10:31 AM', sender: 'me' },
    { text: 'I am good, thanks! How about you?', time: '10:32 AM', sender: 'user' },
    { text: 'Doing great. Just working on a new project.', time: '10:33 AM', sender: 'me' },
    { text: 'See you tomorrow!', time: '10:40 AM', sender: 'user' },
  ];

  newMessage: string = '';

  selectUser(user: any) {
    this.selectedUser = user;
    document.querySelector('.chat-area-container')?.classList.add('show');
    document.querySelector('.sidebar-container')?.classList.add('hide');
  }

  showUserListOnMobile() {
    this.selectedUser = null;
    document.querySelector('.chat-area-container')?.classList.remove('show');
    document.querySelector('.sidebar-container')?.classList.remove('hide');
  }

  sendMessage() {
    if (this.newMessage.trim()) {
      this.messages.push({
        text: this.newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: 'me'
      });
      this.newMessage = '';
    }
  }
}

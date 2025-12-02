import { Component } from '@angular/core';
import {NgFor, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './list.html',
  styleUrls: ['./list.css'],
})
export class ListComponent {
  items: string[]=[];
  newItem: string='';

  addItem(){
    if(this.newItem.trim()!==''){
      this.items.push(this.newItem);
      this.newItem='';
    }
  }
  removeItem(index: number){
    this.items.splice(index,1);
  }
}

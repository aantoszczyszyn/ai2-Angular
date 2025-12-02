import { Component, Input } from '@angular/core';
import { RandomService } from '../random';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-random',
  standalone:true,
  templateUrl: './random.html',
  styleUrls: ['./random.css'],
  imports:[NgIf],
})
export class RandomComponent {
  @Input() max: number=10;
  currentValue:number|null=null;
  color: string='';
  comment:string='';

  constructor(private randomService: RandomService){}
  generate(){
    this.currentValue=this.randomService.getRandom(this.max);
    if(this.currentValue<=this.max/2){
      this.comment='mniejsza lub rowna polowie';
      this.color='green';
    }
    else{
      this.comment='wieksza niz polowa';
      this.color='red';
    }
  }
}

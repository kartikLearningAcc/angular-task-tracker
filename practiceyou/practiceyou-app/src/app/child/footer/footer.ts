import { CommonModule } from "@angular/common";
import { Component, signal } from "@angular/core";

@Component({
    selector:'app-footer',
    imports:[CommonModule],
    templateUrl:'./footer.html',
    styleUrl:'./footer.css'
})

export class Footer{
name=signal("abhi")
}
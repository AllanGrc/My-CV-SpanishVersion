import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-education",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./education.component.html",
  styleUrls: ["./education.component.scss"]
})
export class EducationComponent implements OnInit {
  constructor() {
    console.log("EducationComponent cargado");
  }
  
  ngOnInit(): void {
    // Tu lógica existente
  }
}

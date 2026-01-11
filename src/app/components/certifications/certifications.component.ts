import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-certifications",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./certifications.component.html",
  styleUrls: ["./certifications.component.scss"]
})
export class CertificationsComponent implements OnInit {
  constructor() {
    console.log("CertificationsComponent cargado");
  }
  
  ngOnInit(): void {
    // Tu lógica existente
  }
}

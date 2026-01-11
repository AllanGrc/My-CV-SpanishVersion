import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./contact.html",
  styleUrls: ["./contact.scss"]
})
export class ContactComponent implements OnInit {
  contactForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  errorMessage = "";
  
  private readonly FORMSPREE_CONFIG = {
    formId: "xanrdrwz",
    endpoint: "https://formspree.io/f"
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.contactForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      email: ["", [Validators.required, Validators.email]],
      subject: ["", [Validators.required, Validators.minLength(5)]],
      message: ["", [Validators.required, Validators.minLength(10), Validators.maxLength(500)]]
    });
  }

  async onSubmit(): Promise<void> {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      this.submitError = false;
      
      try {
        const formData = {
          name: this.contactForm.value.name,
          email: this.contactForm.value.email,
          subject: this.contactForm.value.subject,
          message: this.contactForm.value.message,
          _replyto: this.contactForm.value.email,
          _subject: `[CV WebApp] ${this.contactForm.value.subject}`,
          _format: "plain",
          _language: "es"
        };

        const response = await fetch(
          `${this.FORMSPREE_CONFIG.endpoint}/${this.FORMSPREE_CONFIG.formId}`,
          {
            method: "POST",
            body: JSON.stringify(formData),
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            }
          }
        );

        if (response.ok) {
          this.isSubmitting = false;
          this.submitSuccess = true;
          this.contactForm.reset();
          
          setTimeout(() => {
            this.submitSuccess = false;
          }, 8000);
        } else {
          throw new Error(`Error ${response.status}`);
        }
        
      } catch (error: any) {
        this.isSubmitting = false;
        this.submitError = true;
        this.errorMessage = "Error al enviar el mensaje. Por favor, intenta nuevamente.";
        
        setTimeout(() => {
          this.submitError = false;
        }, 10000);
      }
    } else {
      this.contactForm.markAllAsTouched();
    }
  }

  get f() {
    return this.contactForm.controls;
  }
}

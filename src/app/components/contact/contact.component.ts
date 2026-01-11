import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section id="contact" class="contact-section py-5 bg-light">
      <div class="container">
        <div class="row mb-5">
          <div class="col-12 text-center">
            <h2 class="display-5 fw-bold text-primary mb-4">
              <i class="fas fa-envelope me-3"></i>Contacto
            </h2>
            <p class="lead text-muted">Ponte en contacto para oportunidades profesionales</p>
          </div>
        </div>
        
        <div class="row">
          <div class="col-md-6 mb-4">
            <div class="card h-100 border-0 shadow">
              <div class="card-body p-4">
                <h3 class="h4 mb-4 text-primary">
                  <i class="fas fa-info-circle me-2"></i>Información de Contacto
                </h3>
                
                <div class="contact-item mb-4">
                  <div class="d-flex align-items-center mb-3">
                    <div class="contact-icon bg-primary text-white rounded-circle p-3 me-3">
                      <i class="fas fa-phone fa-lg"></i>
                    </div>
                    <div>
                      <h5 class="h6 fw-bold mb-1">Teléfono</h5>
                      <p class="mb-0 text-muted">(+505) 83806424</p>
                    </div>
                  </div>
                </div>
                
                <div class="contact-item mb-4">
                  <div class="d-flex align-items-center mb-3">
                    <div class="contact-icon bg-success text-white rounded-circle p-3 me-3">
                      <i class="fas fa-envelope fa-lg"></i>
                    </div>
                    <div>
                      <h5 class="h6 fw-bold mb-1">Email</h5>
                      <p class="mb-0 text-muted">schoolel.info@gmail.com</p>
                    </div>
                  </div>
                </div>
                
                <div class="contact-item">
                  <div class="d-flex align-items-center">
                    <div class="contact-icon bg-warning text-white rounded-circle p-3 me-3">
                      <i class="fas fa-map-marker-alt fa-lg"></i>
                    </div>
                    <div>
                      <h5 class="h6 fw-bold mb-1">Ubicación</h5>
                      <p class="mb-0 text-muted">Matagalpa, Nicaragua</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="col-md-6">
            <div class="card border-0 shadow">
              <div class="card-body p-4">
                <h3 class="h4 mb-4 text-primary">
                  <i class="fas fa-paper-plane me-2"></i>Enviar Mensaje
                </h3>
                
                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()">
                  <div class="mb-3">
                    <label for="name" class="form-label fw-bold">Nombre completo</label>
                    <input type="text" class="form-control" id="name" 
                           formControlName="name" 
                           placeholder="Ingresa tu nombre">
                  </div>
                  
                  <div class="mb-3">
                    <label for="email" class="form-label fw-bold">Correo electrónico</label>
                    <input type="email" class="form-control" id="email" 
                           formControlName="email" 
                           placeholder="ejemplo@email.com">
                  </div>
                  
                  <div class="mb-3">
                    <label for="message" class="form-label fw-bold">Mensaje</label>
                    <textarea class="form-control" id="message" rows="4" 
                              formControlName="message" 
                              placeholder="Escribe tu mensaje aquí..."></textarea>
                  </div>
                  
                  <button type="submit" class="btn btn-primary btn-lg w-100" 
                          [disabled]="!contactForm.valid">
                    <i class="fas fa-paper-plane me-2"></i>Enviar Mensaje
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-section {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    }
    
    .contact-icon {
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .card {
      transition: transform 0.3s ease;
      border-radius: 15px;
    }
    
    .card:hover {
      transform: translateY(-5px);
    }
  `]
})
export class ContactComponent {
  contactForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    console.log("📞✅ ContactComponent CARGADO!");
    
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }
  
  onSubmit(): void {
    if (this.contactForm.valid) {
      alert('¡Mensaje enviado con éxito! (Esta es una demostración)');
      this.contactForm.reset();
    }
  }
}

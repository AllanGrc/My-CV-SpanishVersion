import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-references",
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="references" class="references-section py-5">
      <div class="container">
        <div class="row mb-5">
          <div class="col-12 text-center">
            <h2 class="display-5 fw-bold text-primary mb-4">
              <i class="fas fa-user-friends me-3"></i>Referencias Personales
            </h2>
            <p class="lead text-muted">Profesionales que avalan mi trayectoria, ética de trabajo y competencias profesionales</p>
          </div>
        </div>
        
        <div class="row g-5">
          <!-- Referencia 1: Hugo Melvin Garcia -->
          <div class="col-lg-4">
            <div class="card reference-card h-100 border-primary border-2 shadow-lg">
              <div class="card-header bg-primary text-white">
                <div class="d-flex justify-content-between align-items-center">
                  <h4 class="h4 mb-0">Hugo Melvin Garcia</h4>
                  <span class="badge bg-light text-primary">Referencia 1</span>
                </div>
                <p class="mb-0 mt-2 opacity-75">Auditor Interno - Sector Público</p>
              </div>
              <div class="card-body">
                <div class="text-center mb-4">
                  <div class="reference-avatar mx-auto mb-3">
                    <i class="fas fa-user-tie fa-3x text-primary"></i>
                  </div>
                  <h5 class="h5 mb-2">Me conoce desde 1980</h5>
                  <p class="text-muted mb-0">Referencia personal de confianza</p>
                </div>
                <div class="reference-details">
                  <h6 class="text-secondary mb-3">
                    <i class="fas fa-building me-2"></i>Información Profesional
                  </h6>
                  <ul class="list-unstyled">
                    <li class="mb-2">
                      <i class="fas fa-briefcase me-2 text-primary"></i>
                      <strong>Cargo:</strong> Auditor Interno
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-university me-2 text-primary"></i>
                      <strong>Institución:</strong> Alcaldía Municipal de San Ramón
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-map-marker-alt me-2 text-primary"></i>
                      <strong>Ubicación:</strong> Municipio de San Ramón, Matagalpa
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-phone me-2 text-primary"></i>
                      <strong>Teléfono:</strong> +505 2727 5172 Ext 25
                    </li>
                  </ul>
                </div>
              </div>
              <div class="card-footer bg-primary bg-opacity-10">
                <small class="text-muted">
                  <i class="fas fa-quote-left me-1"></i>
                  "Profesional confiable con alta ética de trabajo y compromiso con la excelencia"
                </small>
              </div>
            </div>
          </div>
          
          <!-- Referencia 2: Cecilia Flores Leiva -->
          <div class="col-lg-4">
            <div class="card reference-card h-100 border-success border-2 shadow-lg">
              <div class="card-header bg-success text-white">
                <div class="d-flex justify-content-between align-items-center">
                  <h4 class="h4 mb-0">Cecilia Flores Leiva</h4>
                  <span class="badge bg-light text-success">Referencia 2</span>
                </div>
                <p class="mb-0 mt-2 opacity-75">Socióloga e Instructora de Inglés - Educación Superior</p>
              </div>
              <div class="card-body">
                <div class="text-center mb-4">
                  <div class="reference-avatar mx-auto mb-3">
                    <i class="fas fa-chalkboard-teacher fa-3x text-success"></i>
                  </div>
                  <h5 class="h5 mb-2">Me conoce desde 2010</h5>
                  <p class="text-muted mb-0">Conocimiento profesional y personal</p>
                </div>
                <div class="reference-details">
                  <h6 class="text-secondary mb-3">
                    <i class="fas fa-graduation-cap me-2"></i>Información Académica
                  </h6>
                  <ul class="list-unstyled">
                    <li class="mb-2">
                      <i class="fas fa-user-graduate me-2 text-success"></i>
                      <strong>Profesión:</strong> Socióloga e Instructora de Inglés
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-university me-2 text-success"></i>
                      <strong>Institución:</strong> Keiser University
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-map-marker-alt me-2 text-success"></i>
                      <strong>Ubicación:</strong> Matagalpa, Nicaragua
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-phone me-2 text-success"></i>
                      <strong>Teléfono:</strong> +505 8837 6167
                    </li>
                  </ul>
                  <div class="mt-4">
                    <h6 class="text-secondary mb-2">Áreas de Colaboración:</h6>
                    <div class="d-flex flex-wrap gap-2">
                      <span class="badge bg-success">Enseñanza de Inglés</span>
                      <span class="badge bg-success">Metodología Pedagógica</span>
                      <span class="badge bg-primary">Formación Docente</span>
                      <span class="badge bg-info">Coordinación Académica</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="card-footer bg-success bg-opacity-10">
                <small class="text-muted">
                  <i class="fas fa-quote-left me-1"></i>
                  "Educador excepcional con profundo conocimiento pedagógico y dedicación al estudiante"
                </small>
              </div>
            </div>
          </div>
          
          <!-- Referencia 3: Daniel Ernesto Aldana -->
          <div class="col-lg-4">
            <div class="card reference-card h-100 border-warning border-2 shadow-lg">
              <div class="card-header bg-warning text-dark">
                <div class="d-flex justify-content-between align-items-center">
                  <h4 class="h4 mb-0">Daniel Ernesto Aldana</h4>
                  <span class="badge bg-light text-warning">Referencia 3</span>
                </div>
                <p class="mb-0 mt-2 opacity-75">Analista de Planificación - Sector Educación</p>
              </div>
              <div class="card-body">
                <div class="text-center mb-4">
                  <div class="reference-avatar mx-auto mb-3">
                    <i class="fas fa-chart-line fa-3x text-warning"></i>
                  </div>
                  <h5 class="h5 mb-2">Me conoce desde 2014</h5>
                  <p class="text-muted mb-0">Colaboración en proyectos educativos</p>
                </div>
                <div class="reference-details">
                  <h6 class="text-secondary mb-3">
                    <i class="fas fa-chart-bar me-2"></i>Información Institucional
                  </h6>
                  <ul class="list-unstyled">
                    <li class="mb-2">
                      <i class="fas fa-briefcase me-2 text-warning"></i>
                      <strong>Cargo:</strong> Analista de Planificación Municipal
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-university me-2 text-warning"></i>
                      <strong>Institución:</strong> Ministerio de Educación (MINED)
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-map-marker-alt me-2 text-warning"></i>
                      <strong>Ubicación:</strong> Jinotega, Nicaragua
                    </li>
                    <li class="mb-2">
                      <i class="fas fa-phone me-2 text-warning"></i>
                      <strong>Teléfono:</strong> +505 8331 5811
                    </li>
                  </ul>
                  <div class="mt-4">
                    <h6 class="text-secondary mb-2">Áreas de Colaboración:</h6>
                    <div class="d-flex flex-wrap gap-2">
                      <span class="badge bg-warning">Planificación Educativa</span>
                      <span class="badge bg-warning">Análisis de Datos</span>
                      <span class="badge bg-success">Gestión Administrativa</span>
                      <span class="badge bg-info">Coordinación Institucional</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="card-footer bg-warning bg-opacity-10">
                <small class="text-muted">
                  <i class="fas fa-quote-left me-1"></i>
                  "Profesional estratégico con habilidades excepcionales de análisis y coordinación"
                </small>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Estadísticas -->
        <div class="row mt-5">
          <div class="col-12">
            <div class="card border-0 shadow-lg bg-gradient-primary text-white">
              <div class="card-body p-5">
                <div class="row text-center">
                  <div class="col-md-3 col-6 mb-4">
                    <h3 class="display-4 fw-bold">3</h3>
                    <p class="mb-0">Referencias</p>
                    <small>Personales y Profesionales</small>
                  </div>
                  <div class="col-md-3 col-6 mb-4">
                    <h3 class="display-4 fw-bold">44+</h3>
                    <p class="mb-0">Años Máximo</p>
                    <small>Conocimiento más antiguo</small>
                  </div>
                  <div class="col-md-3 col-6 mb-4">
                    <h3 class="display-4 fw-bold">2</h3>
                    <p class="mb-0">Sectores</p>
                    <small>Público y Educación</small>
                  </div>
                  <div class="col-md-3 col-6 mb-4">
                    <h3 class="display-4 fw-bold">100%</h3>
                    <p class="mb-0">Disponibles</p>
                    <small>Para Contacto Directo</small>
                  </div>
                </div>
                <div class="text-center mt-4">
                  <p class="lead mb-0">
                    <i class="fas fa-quote-left me-2"></i>
                    Las mejores referencias son aquellas que se construyen con años de trabajo honesto, compromiso profesional y resultados tangibles
                    <i class="fas fa-quote-right ms-2"></i>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .references-section {
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    }
    
    .reference-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      border-radius: 15px;
    }
    
    .reference-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15) !important;
    }
    
    .reference-avatar {
      width: 100px;
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, rgba(13, 110, 253, 0.1) 0%, rgba(13, 110, 253, 0.05) 100%);
      border-radius: 50%;
      margin: 0 auto;
    }
    
    .bg-gradient-primary {
      background: linear-gradient(135deg, #0d6efd 0%, #0b5ed7 100%) !important;
    }
  `]
})
export class ReferencesComponent {
  constructor() {
    console.log("🤝 ReferencesComponent cargado - CON DATOS REALES");
  }
}

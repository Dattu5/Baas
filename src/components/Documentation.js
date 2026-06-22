import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Server,
  Database,
  Box,
  Layers,
  Activity,
  Zap,
  CheckCircle2,
  Code,
  TerminalSquare
} from "lucide-react";
import "./Documentation.css";

function Documentation() {
  const navigate = useNavigate();

  const handleDemoClick = () => {
    navigate("/demo");
  };

  return (
    <div className="doc-page">
      {/* Navbar */}
      <nav className="doc-nav">
        <div className="doc-nav-container">
          <div className="doc-nav-brand">
            <div className="doc-brand-logo">
              <Layers size={20} color="#fff" />
            </div>
            <span>MicroBaaS</span>
          </div>
          <div className="doc-nav-links">
            <a href="#about">About</a>
            <a href="#architecture">Architecture</a>
            <a href="#services">Services</a>
            <a href="#api">API</a>
            <button onClick={handleDemoClick} className="doc-btn-nav">
              Check Demo
            </button>
          </div>
        </div>
      </nav>

      <div className="doc-main">
        {/* 1. Hero Section */}
        <section className="doc-hero" id="hero">
          <div className="hero-content" style={{ paddingLeft: 100 }}>
            <div className="hero-badge">v1.0.0 Release</div>
            <h1 className="hero-title">
              Microservices <span className="text-gradient">Backend Platform</span>
            </h1>
            <p className="hero-subtitle">
              A robust, scalable backend architecture demonstrating modern microservices patterns, message queues, and API gateways.
            </p>
            <div className="hero-actions">
              <button onClick={handleDemoClick} className="doc-btn doc-btn-primary doc-btn-lg">
                Check Demo <ArrowRight size={18} />
              </button>
              <a href="#architecture" className="doc-btn doc-btn-secondary doc-btn-lg">
                View Architecture
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="glass-card visual-card">
              <div className="visual-code-header">
                <span className="dot dot-r"></span>
                <span className="dot dot-y"></span>
                <span className="dot dot-g"></span>
              </div>
              <pre className="visual-code">
                <code>
                  {`// API Gateway Configuration
const gateway = new ApiGateway({
  routes: [
    { path: '/users', service: 'USER_SERVICE' },
    { path: '/notes', service: 'NOTES_SERVICE' },
    { path: '/notify', service: 'NOTIF_SERVICE' }
  ],
  middlewares: [auth, rateLimit]
});

gateway.listen(3000);`}
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* 2. About Project */}
        <section className="doc-section" id="about">
          <div className="section-header">
            <h2 className="section-title">About The Project</h2>
            <p className="section-desc">Understanding the purpose and the structural design of the platform.</p>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <div className="about-icon"><Zap size={24} /></div>
              <h3>Purpose</h3>
              <p>
                This platform serves as a modern Backend-as-a-Service (BaaS) demonstrating scalable architecture.
                It simplifies resource management, caching strategies, and asynchronous job processing, providing a solid foundation for robust applications.
              </p>
            </div>
            <div className="about-card">
              <div className="about-icon"><Box size={24} /></div>
              <h3>Microservices Architecture</h3>
              <p>
                By decoupling business logic into independent services, we achieve higher fault tolerance, independent scaling, and cleaner codebases.
                Each service handles a distinct domain and communicates over well-defined boundaries.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Architecture Section */}
        <section className="doc-section bg-alt" id="architecture">
          <div className="section-header center">
            <h2 className="section-title">Architecture Overview</h2>
            <p className="section-desc">How our services communicate securely and efficiently.</p>
          </div>
          <div className="arch-diagram">
            <div className="arch-node gateway">
              <Server size={32} />
              <span>API Gateway</span>
            </div>
            <div className="arch-arrows">
              <div className="arrow-down"></div>
              <div className="arrow-down"></div>
              <div className="arrow-down"></div>
            </div>
            <div className="arch-services-row">
              <div className="arch-node service user-svc">
                <Box size={24} />
                <span>User Service</span>
              </div>
              <div className="arch-node service notes-svc">
                <Box size={24} />
                <span>Notes Service</span>
              </div>
              <div className="arch-node service notif-svc">
                <Box size={24} />
                <span>Notification Service</span>
              </div>
            </div>
            <div className="arch-storage-row">
              <div className="arch-storage-group">
                <div className="arch-node db">
                  <Database size={20} />
                  <span>MongoDB</span>
                </div>
              </div>
              <div className="arch-storage-group">
                <div className="arch-node db">
                  <Database size={20} />
                  <span>MongoDB</span>
                </div>
                <div className="arch-node redis">
                  <Database size={20} />
                  <span>Redis</span>
                </div>
              </div>
              <div className="arch-storage-group">
                <div className="arch-node redis">
                  <Database size={20} />
                  <span>Redis (BullMQ)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services Section */}
        <section className="doc-section" id="services">
          <div className="section-header">
            <h2 className="section-title">Core Services</h2>
            <p className="section-desc">Deep dive into each microservice responsibility.</p>
          </div>

          <div className="services-list">
            {/* User Service */}
            <div className="service-detail-card">
              <div className="service-detail-icon bg-blue"><Box size={28} color="#2563eb" /></div>
              <div className="service-detail-content">
                <h3>User Service</h3>
                <p>Manages user identities, authentication profiles, and registration flows.</p>
                <div className="tech-tags">
                  <span className="tech-tag"><Database size={14} /> MongoDB</span>
                  <span className="tech-tag"><Server size={14} /> Express</span>
                </div>
              </div>
            </div>

            {/* Notes Service */}
            <div className="service-detail-card">
              <div className="service-detail-icon bg-green"><Box size={28} color="#059669" /></div>
              <div className="service-detail-content">
                <h3>Notes Service</h3>
                <p>Handles CRUD operations for user notes. Implements advanced caching strategies to ensure low-latency reads.</p>
                <div className="tech-tags">
                  <span className="tech-tag"><Database size={14} /> MongoDB</span>
                  <span className="tech-tag"><Database size={14} /> Redis</span>
                </div>
              </div>
            </div>

            {/* Notification Service */}
            <div className="service-detail-card">
              <div className="service-detail-icon bg-red"><Box size={28} color="#dc2626" /></div>
              <div className="service-detail-content">
                <h3>Notification Service</h3>
                <p>Asynchronous worker service that processes high-volume notification tasks reliably using robust queueing.</p>
                <div className="tech-tags">
                  <span className="tech-tag"><Activity size={14} /> BullMQ</span>
                  <span className="tech-tag"><Database size={14} /> Redis</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. API Endpoints Section */}
        <section className="doc-section bg-alt" id="api">
          <div className="section-header">
            <h2 className="section-title">API Endpoints</h2>
            <p className="section-desc">Explore the exposed RESTful interfaces for each service.</p>
          </div>

          <div className="api-group">
            <h3 className="api-group-title">User Service</h3>
            <div className="api-endpoint">
              <span className="method post">POST</span>
              <span className="path">/users</span>
              <span className="desc">Create a new user</span>
            </div>
            <div className="api-endpoint">
              <span className="method get">GET</span>
              <span className="path">/users</span>
              <span className="desc">List all users</span>
            </div>
            <div className="api-endpoint">
              <span className="method get">GET</span>
              <span className="path">/users/:id</span>
              <span className="desc">Get user by ID</span>
            </div>
          </div>

          <div className="api-group">
            <h3 className="api-group-title">Notes Service</h3>
            <div className="api-endpoint">
              <span className="method post">POST</span>
              <span className="path">/notes</span>
              <span className="desc">Create a new note</span>
            </div>
            <div className="api-endpoint">
              <span className="method get">GET</span>
              <span className="path">/notes</span>
              <span className="desc">List all notes</span>
            </div>
            <div className="api-endpoint">
              <span className="method get">GET</span>
              <span className="path">/notes/:id</span>
              <span className="desc">Get note by ID</span>
            </div>
            <div className="api-endpoint">
              <span className="method put">PUT</span>
              <span className="path">/notes/:id</span>
              <span className="desc">Update note by ID</span>
            </div>
            <div className="api-endpoint">
              <span className="method delete">DELETE</span>
              <span className="path">/notes/:id</span>
              <span className="desc">Delete note by ID</span>
            </div>
          </div>

          <div className="api-group">
            <h3 className="api-group-title">Notification Service</h3>
            <div className="api-endpoint">
              <span className="method post">POST</span>
              <span className="path">/notify</span>
              <span className="desc">Dispatch a new notification</span>
            </div>
          </div>
        </section>

        {/* 6. Workflow Section */}
        <section className="doc-section" id="workflow">
          <div className="section-header">
            <h2 className="section-title">System Workflows</h2>
            <p className="section-desc">How data flows through the system securely and efficiently.</p>
          </div>

          <div className="workflow-grid">
            <div className="workflow-card">
              <div className="workflow-step">1</div>
              <h4>Creating a Note</h4>
              <p>Client sends request to API Gateway → Gateway routes to Notes Service → Note saved to MongoDB.</p>
            </div>
            <div className="workflow-card">
              <div className="workflow-step">2</div>
              <h4>Redis Caching Flow</h4>
              <p>On GET request, Notes Service checks Redis. If cache miss → fetch from MongoDB → store in Redis → return response.</p>
            </div>
            <div className="workflow-card">
              <div className="workflow-step">3</div>
              <h4>Notification Queue Flow</h4>
              <p>Client POSTs to Notification Service → Job added to BullMQ (Redis) → Worker processes job asynchronously → Marks as completed.</p>
            </div>
          </div>
        </section>

        {/* 7. Tech Stack Section */}
        <section className="doc-section bg-alt" id="stack">
          <div className="section-header center">
            <h2 className="section-title">Technology Stack</h2>
            <p className="section-desc">Built with modern, industry-standard tools.</p>
          </div>

          <div className="tech-stack-grid">
            <div className="tech-item"><TerminalSquare size={32} /><span>Node.js</span></div>
            <div className="tech-item"><Server size={32} /><span>Express</span></div>
            <div className="tech-item"><Database size={32} /><span>MongoDB</span></div>
            <div className="tech-item"><Database size={32} /><span>Redis</span></div>
            <div className="tech-item"><Activity size={32} /><span>BullMQ</span></div>
            <div className="tech-item"><Code size={32} /><span>React</span></div>
          </div>
        </section>

        {/* 8. Demo Section */}
        <section className="doc-section doc-cta" id="demo">
          <div className="cta-content glass-card">
            <h2 className="cta-title">Ready to see it in action?</h2>
            <p className="cta-desc">
              Experience the microservices backend interacting with our live React demo frontend.
              Create users, manage notes with Redis caching, and dispatch queue-based notifications.
            </p>
            <div className="cta-features">
              <span><CheckCircle2 size={18} /> Live API Testing</span>
              <span><CheckCircle2 size={18} /> Cache Metrics</span>
              <span><CheckCircle2 size={18} /> Queue Visualization</span>
            </div>
            <button onClick={handleDemoClick} className="doc-btn doc-btn-primary doc-btn-xl">
              Check Demo <ArrowRight size={20} />
            </button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="doc-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <Layers size={24} color="#2563eb" />
            <span>MicroBaaS Documentation</span>
          </div>
          <p className="footer-copy">&copy; 2024 MicroBaaS. All rights reserved. Designed for Portfolio Showcase.</p>
        </div>
      </footer>
    </div>
  );
}

export default Documentation;

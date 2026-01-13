
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>🚀 DevOps Quick Guide</h1>

      <section>
        <h2>🔧 What is DevOps?</h2>
        <p>
          DevOps is a set of practices that combines software development
          (Dev) and IT operations (Ops) to deliver applications faster
          and more reliably.
        </p>
      </section>

      <section>
        <h2>⚙️ DevOps Lifecycle</h2>
        <ul>
          <li>Plan</li>
          <li>Develop</li>
          <li>Build</li>
          <li>Test</li>
          <li>Release</li>
          <li>Deploy</li>
          <li>Monitor</li>
        </ul>
      </section>

      <section>
        <h2>🛠️ Common DevOps Tools</h2>
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Tools</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Source Control</td>
              <td>Git, GitHub, GitLab</td>
            </tr>
            <tr>
              <td>CI/CD</td>
              <td>Jenkins, GitHub Actions</td>
            </tr>
            <tr>
              <td>Containers</td>
              <td>Docker</td>
            </tr>
            <tr>
              <td>Orchestration</td>
              <td>Kubernetes</td>
            </tr>
            <tr>
              <td>Cloud</td>
              <td>AWS, Azure, GCP</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section>
        <h2>📦 Simple CI/CD Flow</h2>
        <pre>
{`
Developer → Git Push
        ↓
   CI Pipeline
        ↓
     Build
        ↓
      Test
        ↓
     Deploy
`}
        </pre>
      </section>

      <footer>
        <p>© 2026 DevOps Guide | Built with React</p>
      </footer>
    </div>
  );
}

export default App;

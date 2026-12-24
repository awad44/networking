import { launch, esc } from '../../shared/quiz.js';

const powerpointCard = (number, title, description, file, slides, size) => {
  const view = `./resources/lecture${number}-view.html`;
  return `<article class="resource-card">
    <span class="badge">PPTX · ${slides} slides · ${size} MB</span>
    <h3>Lecture ${number} · ${esc(title)}</h3>
    <p>${esc(description)}</p>
    <small>${file}</small>
    <div class="resource-actions">
      <a href="${view}" target="_blank" rel="noopener">View Lecture ${number} slide text ↗</a>
      <a href="./resources/${file}" download>Download Lecture ${number} PPTX ↓</a>
    </div>
    <details class="pdf-preview">
      <summary>Preview Lecture ${number} slide text here</summary>
      <iframe title="Lecture ${number} slide-text preview" loading="lazy" src="${view}"></iframe>
    </details>
    <p class="resource-note">Search the slide text here or download the PowerPoint for diagrams, layout and animations.</p>
  </article>`;
};

const resourcesView = () => `<section class="lecture-resources" aria-labelledby="resource-heading"><p class="eyebrow">READ / VIEW / DOWNLOAD</p><h2 id="resource-heading">Lecture resources</h2><p class="resource-intro">Use the original lectures to check a question or revise the main ideas.</p>
  <div class="resource-grid">
    <article class="resource-card"><span class="badge">PPTX · 37 slides · 0.15 MB</span><h3>Lecture 01 · TCP Deep Dive I</h3><p>Reliable transport, TCP headers and options, connection management, sliding windows and flow control.</p><small>IN403_Lecture01_TCP_Deep_Dive_I.pptx</small><div class="resource-actions"><a href="./resources/lecture01-view.html" target="_blank" rel="noopener">View slide text ↗</a><a href="./resources/IN403_Lecture01_TCP_Deep_Dive_I.pptx" download>Download PPTX ↓</a></div><p class="resource-note">The browser view shows slide text. Download the original for diagrams, layout and animations.</p></article>
    <article class="resource-card"><span class="badge">PDF · 34 pages · 0.19 MB</span><h3>Lecture 02 · TCP Congestion Control I</h3><p>Slow start, congestion avoidance, Tahoe/Reno/NewReno, RTO, SACK recovery, AIMD fairness and throughput.</p><small>IN403_Lecture02_TCP_Congestion_Control_I.pdf</small><div class="resource-actions"><a href="./resources/IN403_Lecture02_TCP_Congestion_Control_I.pdf" target="_blank" rel="noopener">Open PDF ↗</a><a href="./resources/IN403_Lecture02_TCP_Congestion_Control_I.pdf" download>Download PDF ↓</a></div><details class="pdf-preview"><summary>Preview PDF here</summary><iframe title="Lecture 02 PDF preview" loading="lazy" src="./resources/IN403_Lecture02_TCP_Congestion_Control_I.pdf#toolbar=1"></iframe><p>If your browser cannot show the PDF here, use Open PDF above.</p></details></article>
    <article class="resource-card"><span class="badge">PDF · 22 pages · 0.07 MB</span><h3>Lecture 02 · Summary</h3><p>A supplementary summary for reviewing Lecture 02.</p><small>Lecture2_summary.pdf</small><div class="resource-actions"><a href="./resources/Lecture2_summary.pdf" target="_blank" rel="noopener">Open summary PDF ↗</a><a href="./resources/Lecture2_summary.pdf" download>Download summary ↓</a></div><details class="pdf-preview"><summary>Preview summary here</summary><iframe title="Lecture 02 summary preview" loading="lazy" src="./resources/Lecture2_summary.pdf#toolbar=1"></iframe><p>If your browser cannot show the PDF here, use Open summary PDF above.</p></details></article>
    <article class="resource-card"><span class="badge">PDF · 36 pages · 0.55 MB</span><h3>Lecture 03 · CUBIC, BBR &amp; Optimization</h3><p>High-BDP paths, CUBIC growth, BBR estimates and states, bufferbloat, AQM, ECN and TCP tuning.</p><small>IN403_Lecture03_TCP_CUBIC_BBR_Optimization.pdf</small><div class="resource-actions"><a href="./resources/IN403_Lecture03_TCP_CUBIC_BBR_Optimization.pdf" target="_blank" rel="noopener">Open Lecture 03 PDF ↗</a><a href="./resources/IN403_Lecture03_TCP_CUBIC_BBR_Optimization.pdf" download>Download Lecture 03 ↓</a></div><details class="pdf-preview"><summary>Preview Lecture 03 here</summary><iframe title="Lecture 03 PDF preview" loading="lazy" src="./resources/IN403_Lecture03_TCP_CUBIC_BBR_Optimization.pdf#toolbar=1"></iframe><p>If your browser cannot display the preview, use Open Lecture 03 PDF above.</p></details></article>
    <article class="resource-card"><span class="badge">PPTX · 30 slides · 0.59 MB</span><h3>Lecture 04 · QoS Fundamentals &amp; Traffic Shaping</h3><p>QoS metrics, application requirements, classification and marking, leaky/token buckets, policing, shaping and Linux traffic control.</p><small>IN403_Lecture04_QoS_Fundamentals_Traffic_Shaping.pptx</small><div class="resource-actions"><a href="./resources/lecture04-view.html" target="_blank" rel="noopener">View Lecture 04 slide text ↗</a><a href="./resources/IN403_Lecture04_QoS_Fundamentals_Traffic_Shaping.pptx" download>Download Lecture 04 PPTX ↓</a></div><details class="pdf-preview"><summary>Preview Lecture 04 slide text here</summary><iframe title="Lecture 04 slide-text preview" loading="lazy" src="./resources/lecture04-view.html"></iframe></details><p class="resource-note">Preview shows searchable slide text. Download the original for diagrams, layout and animations.</p></article>
    <article class="resource-card"><span class="badge">PPTX · 26 slides · 0.51 MB</span><h3>Lecture 05 · Scheduling &amp; IntServ</h3><p>Packet scheduling, WFQ/DRR, RED/WRED, Guaranteed and Controlled-Load services, RSVP signaling and scalability.</p><small>IN403_Lecture05_Scheduling_IntServ.pptx</small><div class="resource-actions"><a href="./resources/lecture05-view.html" target="_blank" rel="noopener">View Lecture 05 slide text ↗</a><a href="./resources/IN403_Lecture05_Scheduling_IntServ.pptx" download>Download Lecture 05 PPTX ↓</a></div><details class="pdf-preview"><summary>Preview Lecture 05 slide text here</summary><iframe title="Lecture 05 slide-text preview" loading="lazy" src="./resources/lecture05-view.html"></iframe></details><p class="resource-note">Preview shows searchable slide text. Download the original for diagrams, layout and animations.</p></article>
    <article class="resource-card"><span class="badge">PPTX · 28 slides · 0.61 MB</span><h3>Lecture 06 · Differentiated Services (DiffServ)</h3><p>DSCP and per-hop behaviors, EF/AF/CS/default, edge conditioning, domain policies, MPLS QoS and design guidelines.</p><small>IN403_Lecture06_DiffServ.pptx</small><div class="resource-actions"><a href="./resources/lecture06-view.html" target="_blank" rel="noopener">View Lecture 06 slide text ↗</a><a href="./resources/IN403_Lecture06_DiffServ.pptx" download>Download Lecture 06 PPTX ↓</a></div><details class="pdf-preview"><summary>Preview Lecture 06 slide text here</summary><iframe title="Lecture 06 slide-text preview" loading="lazy" src="./resources/lecture06-view.html"></iframe></details><p class="resource-note">Preview shows searchable slide text. Download the original for diagrams, layout and animations.</p></article>
    <article class="resource-card">
      <div class="resource-formats">
        <span class="badge">PDF · 18 pages · 0.90 MB</span>
        <span class="badge">PPTX · 18 slides · 0.08 MB</span>
      </div>
      <h3>Lecture 07 · NFV Concepts &amp; Architecture</h3>
      <p>Physical and virtual network functions, ETSI architecture, deployment models and packet-processing performance.</p>
      <div class="resource-actions format-actions">
        <a href="./resources/IN403_Lecture07_NFV_Concepts_Architecture.pdf" target="_blank" rel="noopener">Open PDF ↗</a>
        <a href="./resources/IN403_Lecture07_NFV_Concepts_Architecture.pdf" title="IN403_Lecture07_NFV_Concepts_Architecture.pdf" download>Download PDF ↓</a>
        <a href="./resources/lecture07-view.html" target="_blank" rel="noopener">View slide text ↗</a>
        <a href="./resources/IN403_Lecture07_NFV_Concepts_Architecture.pptx" title="IN403_Lecture07_NFV_Concepts_Architecture.pptx" download>Download PPTX ↓</a>
      </div>
      <details class="pdf-preview">
        <summary>Preview PDF here</summary>
        <iframe title="Lecture 07 PDF preview" loading="lazy" src="./resources/IN403_Lecture07_NFV_Concepts_Architecture.pdf#toolbar=1"></iframe>
        <p>If the preview is unavailable, use Open PDF above.</p>
      </details>
      <details class="pdf-preview">
        <summary>Preview searchable slide text here</summary>
        <iframe title="Lecture 07 slide-text preview" loading="lazy" src="./resources/lecture07-view.html"></iframe>
      </details>
    </article>
    ${powerpointCard("08", "NFV MANO, Service Chaining & Benefits", "Service orders, descriptors, VNF lifecycles and traffic steering, with a worked example for 5,000 branches.", "IN403_Lecture08_NFV_MANO_Chaining_Benefits.pptx", 27, "0.70")}
    ${powerpointCard("09", "SDN Concepts & Architecture", "Network planes, controller interfaces, flow tables, deployment models and path updates after a link failure.", "IN403_Lecture09_SDN_Concepts_Architecture.pptx", 33, "0.13")}
    ${powerpointCard("10", "OpenFlow & Controllers", "Trace packets through flow tables, compare reactive and proactive forwarding, and explore Ryu, P4 and P4Runtime.", "IN403_Lecture10_OpenFlow_Controllers.pptx", 38, "0.63")}
  </div>
</section>`;

function source({ source: ref }) {
  // Lecture 07 has both a PDF and a PowerPoint. Earlier questions predate the format field.
  const isSlide = ref.format === 'pptx' || [1, 4, 5, 6].includes(ref.lecture);
  const label = `Source: Lecture ${ref.lecture} · ${isSlide ? 'slide' : 'PDF page'} ${ref.page}`;
  if (ref.format === 'pptx') {
    const number = String(ref.lecture).padStart(2, '0');
    return `<a class="source" href="./resources/lecture${number}-view.html#slide-${ref.page}" target="_blank" rel="noopener">${label} ↗</a>`;
  }
  return `<span class="source">${label}</span>`;
}

await launch({
  id: 'advance_network_403',
  name: 'Advanced Network 403',
  bank: new URL('./questions.json', import.meta.url),
  themeKey: 'advanced403-theme',
  unit: 'Lecture',
  unitId: q => String(q.source.lecture),
  titles: {
    1: 'TCP Deep Dive', 2: 'TCP Congestion Control', 3: 'CUBIC & BBR',
    4: 'QoS & Traffic Shaping', 5: 'Scheduling & IntServ', 6: 'DiffServ',
    7: 'NFV Concepts & Architecture', 8: 'NFV MANO & Service Chaining',
    9: 'SDN Concepts & Architecture', 10: 'OpenFlow & Controllers'
  },
  intro: `<p class="eyebrow"><span class="tiny-dot"></span> ADVANCED NETWORKING / STUDY SPACE</p><h1>Make the<br>connections <em>click.</em></h1><p class="hero-description">Practice TCP, quality of service, network function virtualization, software-defined networking and OpenFlow. Check each answer against your lecture notes.</p>`,
  stat: `<div><strong>10</strong><span>lectures</span></div>`,
  note: `<section class="course-note"><div class="note-symbol">i</div><div><h3>Built around your lectures.</h3><p>Each answer points to a slide or PDF page. Lecture 07 is available in both formats. For PowerPoints, use the slide order in the preview, even if the number printed on a slide differs.</p></div><span class="note-tag">STUDY / CHECK / REPEAT</span></section>`,
  resources: resourcesView,
  footer: `<footer class="site-footer"><a href="../concept-maps.html">Explore concept maps ↗</a><span>networklab <span>·</span> Made for learning together. · © MOUTASEM-AWAD</span><span>Advanced Network 403 · 10 lectures + summary</span></footer>`,
  source
});

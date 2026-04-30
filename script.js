document.addEventListener("DOMContentLoaded", function () {

let currentCategory = "All";
let activeBtn = null;

const jobData = [
{
  title: "RAG AI Assistant",
  posted: "2026-03-30",
  description: "AI assistant for schools with verified curriculum-based answers system.",
  budget: "$1500 Fixed",
  timeline: "1–3 months",
  tech: ["Python","RAG","FastAPI"],
  category: "AI"
},
{
  title: "E-commerce Platform",
  posted: "2026-04-10",
  description: "Full stack ecommerce system with payments and admin dashboard.",
  budget: "$2500 Fixed",
  timeline: "2–4 months",
  tech: ["React","Node","MongoDB"],
  category: "Web"
},
{
  title: "AI Chatbot System",
  posted: "2026-04-18",
  description: "Customer support chatbot using NLP and OpenAI API.",
  budget: "$1000 Fixed",
  timeline: "3–6 weeks",
  tech: ["Python","NLP","OpenAI"],
  category: "AI"
},
{
  title: "Landing Page Design",
  posted: "2026-04-22",
  description: "Modern SaaS landing page with conversion optimization.",
  budget: "$600 Fixed",
  timeline: "1 week",
  tech: ["HTML","Tailwind"],
  category: "Design"
},

{
  title: "RAG-Powered AI Assistant for K-12 Schools",
  posted: "2026-03-30 18:38:29",
  description: "About the Project\nWe're building an AI assistant for K-12 schools. One that stays strictly on curriculum. No hallucinations, no generic answers. Every response is grounded in verified Cambridge textbooks with citations.\n\nWhat We Need Built\n- RAG pipeline: document ingestion, embeddings, vector retrieval, LLM response layer\n- Knowledge base: Cambridge curriculum (Grades 1–12 Maths, Science, English)\n- Multilingual support: Arabic, French, English\n- Role-based access: Student, Teacher, Admin\n- Interfaces: Telegram Bot / Web Dashboard\n- Admin panel: document upload & knowledge base management\n\nWho We Are Looking For\n- Strong RAG system experience\n- Vector database + multilingual pipelines knowledge\n- Scalable backend architecture design\n- End-to-end ownership of delivery",
  budget: "$1500 Fixed",
  timeline: "1–3 months",
  tech: ["Python","RAG","FastAPI","Vector DB","LLM","LlamaIndex"],
  category: "AI",
  link: "https://www.upwork.com/jobs/RAG-AI-Assistant"
},

{
  title: "Real Estate Listing Platform",
  posted: "2026-04-26",
  description: "Build a real estate platform with property listing, filters, map integration and agent dashboard.",
  budget: "$2000 Fixed",
  timeline: "4–6 weeks",
  tech: ["Next.js","Node","PostgreSQL"],
  category: "Web",
  link: "#"
},

{
  title: "Fintech Mobile App UI/UX",
  posted: "2026-04-27",
  description: "Design modern fintech mobile application with onboarding flow, dashboard, and transaction UI.",
  budget: "$900 Fixed",
  timeline: "10–15 days",
  tech: ["Figma","UI/UX","Prototyping"],
  category: "Design",
  link: "#"
},

{
  title: "Machine Learning API Deployment",
  posted: "2026-04-28",
  description: "Deploy ML model as scalable REST API with authentication, logging and Docker support.",
  budget: "$1800 Fixed",
  timeline: "3–5 weeks",
  tech: ["Python","ML","FastAPI","Docker"],
  category: "AI",
  link: "#"
}

];

const container = document.getElementById("jobContainer");
const modal = document.getElementById("jobModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");


function shortDesc(text) {
  if (!text) return "";
  return text.length > 120 ? text.substring(0, 120) + "..." : text;
}


function displayJobs(jobs) {

container.innerHTML = "";

jobs.forEach(job => {

const card = document.createElement("div");

card.className = `
bg-white rounded-2xl p-5 border shadow-sm
hover:shadow-lg hover:-translate-y-1 transition cursor-pointer
flex flex-col
`;

card.innerHTML = `
<h2 class="text-lg font-semibold text-gray-900">${job.title}</h2>

<p class="text-xs text-gray-400 mt-1">Posted: ${job.posted}</p>

<p class="text-sm text-gray-600 mt-3">
${shortDesc(job.description)}
</p>

<div class="flex flex-wrap gap-2 mt-3">
${job.tech.map(t => `
<span class="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full border">
${t}
</span>
`).join("")}
</div>

<div class="flex justify-between mt-4 text-sm">
<span class="font-semibold text-gray-900">${job.budget}</span>
<span class="text-gray-500">${job.timeline}</span>
</div>

<button class="mt-4 bg-indigo-600 text-white py-2 rounded-xl hover:bg-indigo-700 transition">
View Details
</button>
`;

card.querySelector("button").addEventListener("click", () => openModal(job));

container.appendChild(card);

});
}


function openModal(job) {

modal.classList.remove("hidden");
modal.classList.add("flex");

modalBody.innerHTML = `
<div class="space-y-5 max-h-[80vh] overflow-y-auto pr-2 w-full bg-white rounded-2xl p-6">
  <div>
    <h2 class="text-2xl font-bold text-gray-900">${job.title}</h2>
    <p class="text-xs text-gray-400 mt-1">Posted: ${job.posted}</p>
  </div>

  <div class="text-gray-700 leading-relaxed whitespace-pre-line">
    ${job.description}
  </div>

  <div class="grid grid-cols-2 gap-3 bg-gray-50 p-4 rounded-xl border text-sm">
    <p><b>Budget:</b> ${job.budget}</p>
    <p><b>Timeline:</b> ${job.timeline}</p>
    <p><b>Category:</b> ${job.category}</p>
    <p><b>Posted:</b> ${job.posted}</p>
  </div>

  <div>
    <h3 class="text-sm font-semibold text-gray-800 mb-2">Tech Stack</h3>
    <div class="flex flex-wrap gap-2">
      ${job.tech.map(t => `
        <span class="text-xs bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border">
          ${t}
        </span>
      `).join("")}
    </div>
  </div>

  <a href="${job.link || '#'}" target="_blank"
     class="block text-center w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl transition">
    Apply Now
  </a>

</div>
`;
}


function filterJobs() {

const search = document.getElementById("searchInput").value.toLowerCase();

const filtered = jobData.filter(job => {

const matchSearch =
search === "" ||
job.title.toLowerCase().includes(search) ||
job.description.toLowerCase().includes(search) ||
job.tech.join(" ").toLowerCase().includes(search);

const matchCategory =
currentCategory === "All" ||
job.category === currentCategory;

return matchSearch && matchCategory;

});

displayJobs(filtered);
}


function filterCategory(category, btn) {

currentCategory = category;

if (activeBtn) {
activeBtn.classList.remove("bg-indigo-600","text-white");
activeBtn.classList.add("bg-gray-200");
}

btn.classList.add("bg-indigo-600","text-white");
btn.classList.remove("bg-gray-200");

activeBtn = btn;

filterJobs();
}


function closeModalFn() {
modal.classList.add("hidden");
modal.classList.remove("flex");
}

closeModal.addEventListener("click", closeModalFn);

modal.addEventListener("click", (e) => {
if (e.target === modal) closeModalFn();
});

document.addEventListener("keydown", (e) => {
if (e.key === "Escape") closeModalFn();
});

window.filterJobs = filterJobs;
window.filterCategory = filterCategory;

displayJobs(jobData);

});
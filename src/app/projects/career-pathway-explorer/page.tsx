import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Career Pathway Explorer | Edgar Ojeda",
  description: "A source-linked career search for IT students. My frontend work, a live example, and what peer testing found.",
};

const repo = "https://github.com/edgaroj52218/is373-group-content-system";
const demo = "https://pathways.mohammedhammoudeh.duckdns.org/";
const bls = "https://www.bls.gov/ooh/computer-and-information-technology/computer-support-specialists.htm";

export default function CareerPathwayExplorer() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#e5e5e5]">
      <article className="mx-auto max-w-3xl px-6 py-12 leading-relaxed sm:px-10 sm:py-20 [&_a]:text-[#93c5fd] [&_a]:underline [&_a]:underline-offset-4 [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_p+p]:mt-4">
        <Link href="/">Edgar Ojeda’s portfolio</Link>
        <header className="mt-12 border-b border-[#333] pb-9">
          <p className="text-sm text-neutral-400">Edgar Ojeda · NJIT IS373 · Group Content System</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">Career Pathway Explorer</h1>
          <p className="mt-5 max-w-2xl text-lg text-neutral-300">
            An IT student may know they enjoy fixing computers and helping people, but have only a vague idea
            of which jobs involve both. We built a search that turns a short description of their interests
            into up to three career options, each with a reason and a source they can open.
          </p>
          <nav aria-label="Project links" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <a href={demo}>Try the hosted project</a>
            <a href={repo}>View the source code</a>
          </nav>
        </header>

        <section className="mt-10" aria-labelledby="demo">
          <h2 id="demo" className="mb-4 text-2xl font-semibold text-white">Try one search and verify the result</h2>
          <ol className="list-decimal space-y-3 pl-6">
            <li>
              On the hosted page, search <strong>fixing computers and helping people</strong>.
              In Fangze Wang’s December 9 check, this returned one result, <strong>IT Support / Computer user
              support specialist</strong>, with a reason drawn from the pathway’s skills section.
            </li>
            <li>
              Open the result’s Bureau of Labor Statistics link. Under <strong>How to Become One</strong>,
              find <strong>Important Qualities</strong>. The handbook describes listening to users,
              explaining solutions in everyday language, and diagnosing and solving computer problems.
              <a href={bls + "#tab-4"}> Open the BLS handbook section</a>.
            </li>
            <li>
              If those tasks fit what the student wants to do, the result gives them a job title to
              research. I would pause if the reason hinged on a single shared word or the linked section
              failed to support the claim. The handbook describes the occupation in general, so a student
              weighing a specific job would still need that employer’s description.
            </li>
          </ol>
          <p className="mt-4"><a href={repo + "#hosted-verification"}>December 9 hosted check</a></p>
        </section>

        <section className="mt-10" aria-labelledby="source">
          <h2 id="source" className="mb-4 text-2xl font-semibold text-white">How the source reaches the result</h2>
          <p>
            We registered the BLS handbook entry as <code>BLS-OOH-CSS</code> and cited that ID in the
            IT Support pathway. BLS permits reuse of its public-domain text and asks for attribution.
            I recorded myself as reviewer and marked Mohamad’s pathway published in Git. The importer
            checks source IDs and publication metadata, then stores the section text, citations, and
            search vectors in SQLite. The match API searches published pathways and returns a match
            explanation and source links for the student interface.
          </p>
          <p>
            <a href="https://www.bls.gov/bls/linksite.htm">BLS reuse policy</a>
            {" · "}<a href={repo + "/blob/main/sources/manifest.json"}>Source register</a>
            {" · "}<a href={repo + "/blob/main/pathways/it-support.md"}>IT Support pathway</a>
          </p>
          <p>
            We chose TF-IDF because the initial collection was small and term overlap gave us a way
            to inspect why a section matched. The query and pathway sections become weighted word
            vectors. We compare them with cosine similarity and rank each pathway by its best-matching
            section. Dense embeddings could better handle paraphrases and would require their own
            evaluation. A graph could support browsing links between careers and skills, with additional
            effort to curate those links and map free-text queries to them.
          </p>
          <p><a href={repo + "/blob/main/app/pathways.py"}>Importer and matcher</a></p>
        </section>

        <section className="mt-10" aria-labelledby="contribution">
          <h2 id="contribution" className="mb-4 text-2xl font-semibold text-white">What I built, checked, and changed</h2>
          <p>
            I built the interest form, match explanations, source links, and empty and error states.
            I also drafted the network and systems administration and software development pathways.
            An AI-assisted Chromium check of my prototype covered keyboard submission and link focus,
            a 360px viewport, no results, a failed request, and invalid links. It used simulated API
            responses and checked the links in the page.
            {" "}<a href={repo + "/pull/3"}>My frontend and pathway contribution</a>
            {" · "}<a href={repo + "/blob/main/career-pathway/checks.md"}>Prototype check record</a>
          </p>
          <p>
            During IT Support review, I marked the pathway published and updated test fixtures to set
            draft and published status explicitly. This kept the draft-exclusion check meaningful
            after the real pathway changed status. The commit records 10 local tests passing.
            {" "}<a href={repo + "/pull/1"}>IT Support review</a>
            {" · "}<a href={repo + "/commit/821442a7eb858d5f5e7b69de1ae87111058ed09e"}>Fixture change and test result</a>
          </p>
          <p>
            Mohamad Hammoudeh built the importer and matching API, maintained hosting, and added
            integration tests for the response fields the student page needs. Fangze Wang built the
            editorial workflow and tested the hosted search. ChatGPT assisted with the plan, pathway
            drafts, frontend prototype, isolated checks, and drafting this article.
            {" "}<a href={repo + "/pull/4"}>Frontend and API integration</a>
            {" · "}<a href={repo + "/pull/2"}>Editorial workflow</a>
          </p>
        </section>

        <section className="mt-10" aria-labelledby="peer-review">
          <h2 id="peer-review" className="mb-4 text-2xl font-semibold text-white">What peer review found</h2>
          <p>
            Fangze searched <strong>walking</strong> and got IT Support because a passage mentions
            walking someone through a fix. This showed that a valid citation can accompany a weak
            recommendation.
            {" "}<a href={repo + "/issues/5"}>Peer review issue #5</a>
            {" · "}<a href={repo + "/pull/6"}>Hosted check documentation change</a>
          </p>
          <p>
            In my local fix, a match based on a single shared word needs support from the pathway
            title or its curated tags. A December 10 retest of local commit <code>08d02d3</code>
            imported the pathways into a fresh SQLite database. Both <strong>walking</strong> and
            {" "}<strong>baking bread</strong> returned zero results. Both <strong>fixing computers
            and helping people</strong> and <strong>helping people troubleshoot computers</strong>
            still returned IT Support and matched its skills section. The issue is open while the
            fix awaits integration and a hosted retest.
          </p>
          <p>
            The six-reviewed-pathway target, the exact revision imported on the host, and a full
            hosted keyboard and physical-phone check remain open in the team record.
          </p>
        </section>
      </article>
    </main>
  );
}


"use client";

import "@/styles/fonts/inter.css";
import styles from "./careers.module.css";
import {
  asPage,
  ComponentViewportProvider,
  Container,
  cx,
  GeneratedComponentContext,
  getRootLayoutProp,
  HTMLStyle,
  RichText,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext } from "motion/react";
import * as React from "react";
import JobApplicationForm from "@/code/jobapply";
import * as body from "@/styles/text/body";

const API_URL = "https://api.beonlineict.com/api";

const breakpoints = {
  Phone: "(max-width: 809.98px)",
  Desktop: "(min-width: 1200px)",
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
} as const;

const hiddenClassNames = {
  Phone: "hidden-phone",
  Desktop: "hidden-desktop",
  Tablet: "hidden-tablet",
};

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

interface JobVacancy {
  id: number;
  title: string;
  slug: string;
  department: string | null;
  location: string;
  employment_type: string;
  description: string;
  requirements: string | null;
  responsibilities: string | null;
  application_deadline: string | null;
  status: "draft" | "published";
  display_order: number;
}

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  [changeHandler: `on${string}Change`]:
    | ((value: any) => void)
    | undefined;
}

function TextList({ value }: { value: string | null }) {
  if (!value) return null;

  const items = value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (!items.length) return null;

  return (
    <ul className="bo-careers-list">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function formatDeadline(value: string | null) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

const CareersPage = React.forwardRef<HTMLDivElement, Props>(
  function CareersPage(props, ref) {
    const refBinding = useFallbackRef(ref);

    const {
      style,
      className,
      layoutId,
      variant,
      ...restProps
    } = getProps(props);

    const [baseVariant] = useHydratedBreakpointVariants(
      variant,
      breakpoints,
      false,
      hiddenClassNames
    );

    const [jobs, setJobs] = React.useState<JobVacancy[]>([]);
    const [jobsLoading, setJobsLoading] = React.useState(true);
    const [jobsError, setJobsError] = React.useState("");

    React.useEffect(() => {
      let cancelled = false;

      async function fetchJobs() {
        try {
          setJobsLoading(true);
          setJobsError("");

          const response = await fetch(
            `${API_URL}/job-vacancies`,
            {
              method: "GET",
              headers: {
                Accept: "application/json",
              },
              cache: "no-store",
            }
          );

          if (!response.ok) {
            throw new Error("Failed to fetch vacancies.");
          }

          const result = await response.json();

          if (!result.success || !Array.isArray(result.data)) {
            throw new Error("Invalid jobs response.");
          }

          if (!cancelled) {
            const publishedJobs = result.data.filter(
              (job: JobVacancy) => job.status === "published"
            );

            publishedJobs.sort(
              (a: JobVacancy, b: JobVacancy) =>
                (a.display_order ?? 0) - (b.display_order ?? 0)
            );

            setJobs(publishedJobs);
          }
        } catch (error) {
          console.error("Job vacancies error:", error);

          if (!cancelled) {
            setJobsError(
              "We are unable to load available positions right now. Please try again later."
            );
          }
        } finally {
          if (!cancelled) {
            setJobsLoading(false);
          }
        }
      }

      fetchJobs();

      return () => {
        cancelled = true;
      };
    }, []);

    const scopingClassNames = cx(styles.page, body.className);

    const hasLayoutTemplate =
      React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

    const hasInheritedFlowEffect = Boolean(
      (
        React.useContext(MotionConfigContext)?.transition as
          | { layout?: unknown }
          | undefined
      )?.layout
    );

    const motionLayout = getRootLayoutProp(
      hasLayoutTemplate,
      hasInheritedFlowEffect
    );

    const componentScopeId = "rwo3rnZAq";

    useCustomCursors({});

    return (
      <GeneratedComponentContext.Provider
        value={{
          activeVariantId: baseVariant,
          humanReadableVariantMap: {
            Desktop: "Desktop",
            Phone: "Phone",
            Tablet: "Tablet",
          },
          primaryVariantId: "Desktop",
          hiddenClassNames,
        }}
      >
        <LayoutGroup id={layoutId ?? componentScopeId}>
          <HTMLStyle value="html body { background: #F7FAFC; }" />

          <HTMLStyle
            value={`
              .bo-careers-page {
                --bo-navy: #102E49;
                --bo-teal: #159EAE;
                --bo-cyan: #35C7CF;
                --bo-muted: #647789;
                --bo-border: #E2EAF0;
                --bo-background: #F7FAFC;
                font-family: Inter, sans-serif !important;
                color: var(--bo-navy);
              }

              .bo-careers-page * {
                box-sizing: border-box;
              }

              /* COMPACT PAGE INTRODUCTION */

              .bo-careers-page .bo-careers-intro {
                max-width: 1100px;
                margin: 0 auto;
                padding: 42px 28px 28px;
                text-align: center;
              }

              .bo-careers-page .bo-careers-eyebrow {
                display: inline-flex;
                align-items: center;
                gap: 7px;
                padding: 6px 11px;
                border: 1px solid #D6EDF0;
                border-radius: 100px;
                background: #EFF9FA;
                color: #138B99;
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 1px;
                margin-bottom: 13px;
              }

              .bo-careers-page .bo-careers-eyebrow::before {
                content: "";
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: var(--bo-teal);
              }

              .bo-careers-page .bo-careers-title {
                max-width: 750px;
                margin: 0 auto 10px;
                color: var(--bo-navy);
                font-size: clamp(30px, 3.5vw, 43px);
                font-weight: 750;
                line-height: 1.12;
                letter-spacing: -1.5px;
              }

              .bo-careers-page .bo-careers-title span {
                color: var(--bo-teal);
              }

              .bo-careers-page .bo-careers-subtitle {
                max-width: 600px;
                margin: 0 auto;
                color: var(--bo-muted);
                font-size: 14px;
                line-height: 1.6;
              }

              .bo-careers-page .bo-careers-intro-note {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 8px 20px;
                margin-top: 15px;
                color: #526B7D;
                font-size: 11px;
                font-weight: 500;
              }

              .bo-careers-page .bo-careers-intro-note span {
                display: inline-flex;
                align-items: center;
                gap: 8px;
              }

              .bo-careers-page .bo-careers-intro-note span::before {
                content: "✓";
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 19px;
                height: 19px;
                border-radius: 50%;
                background: #E5F5F5;
                color: #138B99;
                font-size: 11px;
                font-weight: 800;
              }

              .bo-careers-page .bo-careers-positions {
                max-width: 1160px;
                margin: 0 auto;
                padding: 48px 28px 85px;
              }

              .bo-careers-page .bo-careers-section-heading {
                display: flex;
                justify-content: space-between;
                align-items: end;
                gap: 20px;
                margin-bottom: 30px;
              }

              .bo-careers-page .bo-careers-section-heading h2 {
                margin: 0 0 8px;
                color: var(--bo-navy);
                font-size: 30px;
                font-weight: 750;
                letter-spacing: -0.8px;
              }

              .bo-careers-page .bo-careers-section-heading p {
                margin: 0;
                color: var(--bo-muted);
                font-size: 14px;
                line-height: 1.6;
              }

              .bo-careers-page .bo-careers-count {
                flex-shrink: 0;
                padding: 8px 13px;
                border-radius: 30px;
                background: #EAF5F7;
                color: #147F8D;
                font-size: 12px;
                font-weight: 700;
              }

              .bo-careers-page .bo-careers-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 22px;
              }

              .bo-careers-page .bo-careers-card {
                display: flex;
                flex-direction: column;
                min-width: 0;
                padding: 27px;
                border: 1px solid var(--bo-border);
                border-radius: 17px;
                background: #FFFFFF;
                box-shadow: 0 5px 22px rgba(16, 46, 73, 0.035);
                transition: transform 180ms ease, box-shadow 180ms ease,
                  border-color 180ms ease;
              }

              .bo-careers-page .bo-careers-card:hover {
                transform: translateY(-4px);
                border-color: #B8DDE1;
                box-shadow: 0 14px 35px rgba(16, 46, 73, 0.09);
              }

              .bo-careers-page .bo-careers-card-top {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                gap: 15px;
                margin-bottom: 17px;
              }

              .bo-careers-page .bo-careers-job-icon {
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                width: 45px;
                height: 45px;
                border-radius: 12px;
                background: #EAF6F7;
                color: #148D9A;
                font-size: 20px;
              }

              .bo-careers-page .bo-careers-job-type {
                display: inline-block;
                padding: 7px 11px;
                border-radius: 30px;
                background: #F0F5F8;
                color: #536D80;
                font-size: 11px;
                font-weight: 700;
              }

              .bo-careers-page .bo-careers-job-title {
                margin: 0 0 13px;
                color: var(--bo-navy);
                font-size: 21px;
                font-weight: 750;
                line-height: 1.35;
                letter-spacing: -0.4px;
              }

              .bo-careers-page .bo-careers-meta {
                display: flex;
                flex-wrap: wrap;
                gap: 9px 17px;
                margin-bottom: 20px;
                color: #647789;
                font-size: 12px;
              }

              .bo-careers-page .bo-careers-meta span {
                display: inline-flex;
                align-items: center;
                gap: 6px;
              }

              .bo-careers-page .bo-careers-description {
                padding-top: 17px;
                border-top: 1px solid #EDF1F4;
                color: #526779;
                font-size: 13px;
                line-height: 1.8;
                overflow-wrap: anywhere;
              }

              .bo-careers-page .bo-careers-description p {
                margin: 0 0 13px;
              }

              .bo-careers-page .bo-careers-description strong {
                display: block;
                margin: 17px 0 7px;
                color: var(--bo-navy);
                font-size: 13px;
              }

              .bo-careers-page .bo-careers-list {
                display: grid;
                gap: 7px;
                margin: 7px 0 16px;
                padding-left: 19px;
              }

              .bo-careers-page .bo-careers-list li {
                padding-left: 3px;
              }

              .bo-careers-page .bo-careers-deadline {
                margin-top: 17px !important;
                padding: 11px 13px;
                border-radius: 9px;
                background: #F5F8FA;
                color: #526779;
                font-size: 12px;
              }

              .bo-careers-page .bo-careers-card-footer {
                display: flex;
                justify-content: flex-end;
                margin-top: auto;
                padding-top: 22px;
              }

              .bo-careers-page .bo-careers-apply-link {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 9px;
                padding: 12px 18px;
                border-radius: 8px;
                background: var(--bo-navy);
                color: #FFFFFF !important;
                font-size: 12px;
                font-weight: 700;
                text-decoration: none !important;
                transition: background 180ms ease, transform 180ms ease;
              }

              .bo-careers-page .bo-careers-apply-link:hover {
                background: var(--bo-teal);
                transform: translateY(-1px);
              }

              .bo-careers-page .bo-careers-state {
                grid-column: 1 / -1;
                padding: 45px 25px;
                border: 1px solid var(--bo-border);
                border-radius: 15px;
                background: #FFFFFF;
                text-align: center;
                color: var(--bo-muted);
                font-size: 14px;
                line-height: 1.7;
              }

              .bo-careers-page .bo-careers-state strong {
                display: block;
                margin-bottom: 8px;
                color: var(--bo-navy);
                font-size: 18px;
              }

              .bo-careers-page .bo-careers-application {
                padding: 75px 28px 90px;
                background: #EDF5F8;
              }

              .bo-careers-page .bo-careers-application-inner {
                max-width: 950px;
                margin: 0 auto;
              }

              .bo-careers-page .bo-careers-application-heading {
                margin-bottom: 30px;
                text-align: center;
              }

              .bo-careers-page .bo-careers-application-heading h2 {
                margin: 0 0 12px;
                color: var(--bo-navy);
                font-size: clamp(27px, 4vw, 36px);
                font-weight: 750;
                letter-spacing: -1px;
              }

              .bo-careers-page .bo-careers-application-heading p {
                max-width: 600px;
                margin: 0 auto;
                color: var(--bo-muted);
                font-size: 14px;
                line-height: 1.7;
              }

              .bo-careers-page .bo-careers-form-card {
                overflow: hidden;
                padding: 25px;
                border: 1px solid #DCE7ED;
                border-radius: 17px;
                background: #FFFFFF;
                box-shadow: 0 12px 35px rgba(16, 46, 73, 0.06);
              }

              /* MOBILE */

              @media (max-width: 809.98px) {
                .bo-careers-page .bo-careers-intro {
                  padding: 32px 18px 22px;
                }

                .bo-careers-page .bo-careers-title {
                  font-size: 32px;
                  letter-spacing: -1px;
                }

                .bo-careers-page .bo-careers-subtitle {
                  font-size: 13px;
                }

                .bo-careers-page .bo-careers-intro-note {
                  gap: 8px 13px;
                  margin-top: 13px;
                  font-size: 10px;
                }

                .bo-careers-page .bo-careers-positions {
                  padding: 35px 18px 60px;
                }

                .bo-careers-page .bo-careers-section-heading {
                  align-items: flex-start;
                  flex-direction: column;
                }

                .bo-careers-page .bo-careers-section-heading h2 {
                  font-size: 25px;
                }

                .bo-careers-page .bo-careers-grid {
                  grid-template-columns: 1fr;
                  gap: 15px;
                }

                .bo-careers-page .bo-careers-card {
                  padding: 21px;
                }

                .bo-careers-page .bo-careers-job-title {
                  font-size: 19px;
                }

                .bo-careers-page .bo-careers-application {
                  padding: 55px 16px 65px;
                }

                .bo-careers-page .bo-careers-form-card {
                  padding: 13px;
                }
              }
            `}
          />

          <motion.div
            {...restProps}
            className={cx(
              scopingClassNames,
              styles.root,
              className,
              "bo-careers-page"
            )}
            ref={refBinding}
            style={style}
          >
            {/* PAGE INTRODUCTION */}

            <motion.div
              className="bo-careers-intro"
              data-name="Page introduction"
              layout={motionLayout}
            >
              <div className="bo-careers-eyebrow">
                CAREERS &amp; RECRUITMENT · BEONLINE ETHIOPIA
              </div>

              <h1 className="bo-careers-title">
                Build Your Career
                <br />
                with <span>BeOnline</span>
              </h1>

              <p className="bo-careers-subtitle">
                Be part of a team delivering technology solutions
                that help organizations grow. Explore our current
                opportunities and take the next step in your career.
              </p>

              <div className="bo-careers-intro-note">
                <span>Technology-driven team</span>
                <span>Professional growth</span>
                <span>Addis Ababa, Ethiopia</span>
              </div>
            </motion.div>

            {/* AVAILABLE POSITIONS */}

            <motion.section
              className="bo-careers-positions"
              data-name="Available Positions"
              layout={motionLayout}
            >
              <div className="bo-careers-section-heading">
                <div>
                  <h2>Explore Opportunities</h2>
                  <p>
                    Find a role where your skills and ideas can make
                    an impact.
                  </p>
                </div>

                {!jobsLoading && !jobsError && (
                  <span className="bo-careers-count">
                    {jobs.length}{" "}
                    {jobs.length === 1 ? "OPEN POSITION" : "OPEN POSITIONS"}
                  </span>
                )}
              </div>

              <div className="bo-careers-grid">
                {jobsLoading && (
                  <div className="bo-careers-state">
                    <strong>Finding opportunities...</strong>
                    Please wait while we load our current vacancies.
                  </div>
                )}

                {!jobsLoading && jobsError && (
                  <div className="bo-careers-state" role="alert">
                    <strong>Unable to load vacancies</strong>
                    {jobsError}
                  </div>
                )}

                {!jobsLoading && !jobsError && jobs.length === 0 && (
                  <div className="bo-careers-state">
                    <strong>No open positions at the moment</strong>
                    We don't have any current vacancies. Please check
                    back soon for new opportunities.
                  </div>
                )}

                {!jobsLoading &&
                  !jobsError &&
                  jobs.map((job) => (
                    <article
                      key={job.id}
                      className="bo-careers-card"
                      data-name="Job Vacancy Card"
                    >
                      <div className="bo-careers-card-top">
                        <div className="bo-careers-job-icon">
                          ✦
                        </div>

                        <span className="bo-careers-job-type">
                          {job.employment_type}
                        </span>
                      </div>

                      <h3 className="bo-careers-job-title">
                        {job.title}
                      </h3>

                      <div className="bo-careers-meta">
                        <span>⌖ {job.location}</span>

                        {job.department && (
                          <span>▧ {job.department}</span>
                        )}
                      </div>

                      <div className="bo-careers-description">
                        <p>{job.description}</p>

                        {job.responsibilities && (
                          <>
                            <strong>Responsibilities</strong>
                            <TextList value={job.responsibilities} />
                          </>
                        )}

                        {job.requirements && (
                          <>
                            <strong>Qualifications &amp; Requirements</strong>
                            <TextList value={job.requirements} />
                          </>
                        )}

                        {job.application_deadline && (
                          <p className="bo-careers-deadline">
                            <strong>Application Deadline</strong>
                            {formatDeadline(job.application_deadline)}
                          </p>
                        )}
                      </div>

                      <div className="bo-careers-card-footer">
                        <a
                          href="#apply"
                          className="bo-careers-apply-link"
                        >
                          Apply for this position <span>→</span>
                        </a>
                      </div>
                    </article>
                  ))}
              </div>
            </motion.section>

            {/* JOB APPLICATION FORM */}

            <motion.section
              id="apply"
              className="bo-careers-application"
              data-name="Job Application Form Section"
              layout={motionLayout}
            >
              <div className="bo-careers-application-inner">
                <div className="bo-careers-application-heading">
                  <h2>Ready to Join Our Team?</h2>
                  <p>
                    Submit your application using the form below.
                    Our team will review your information and contact
                    you if your profile matches an opportunity.
                  </p>
                </div>

                <div className="bo-careers-form-card">
                  <ComponentViewportProvider>
                    <Container
                      className={styles.jobApplicationForm}
                      isAuthoredByUser
                      layout={motionLayout}
                      nodeId="JobApplicationForm"
                      scopeId="CareersPage"
                    >
                      <JobApplicationForm
                        accent="rgb(21, 158, 174)"
                        background="rgb(255, 255, 255)"
                        border="rgb(218, 229, 236)"
                        font={{
                          fontFamily:
                            '"Inter", "Inter Placeholder", sans-serif',
                          fontSize: "15px",
                          fontStyle: "normal",
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                          lineHeight: "1.4em",
                        }}
                        height="100%"
                        id="JobApplicationForm"
                        radius={10}
                        text="rgb(16, 46, 73)"
                        width="100%"
                      />
                    </Container>
                  </ComponentViewportProvider>
                </div>
              </div>
            </motion.section>
          </motion.div>

          <div id="overlay" />
        </LayoutGroup>
      </GeneratedComponentContext.Provider>
    );
  }
);

export default asPage(CareersPage);

CareersPage.displayName = "Apply for a Job";

CareersPage.defaultProps = {
  height: 3100,
  width: 1200,
};

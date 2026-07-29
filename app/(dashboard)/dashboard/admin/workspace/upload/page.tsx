import { PageHeading, DemoNotice } from "@/components/dashboard/primitives";
import { UploadWizard } from "@/components/dashboard/workspace/UploadWizard";
import { getStudentWellbeing } from "@/lib/dashboard/wellbeing";

export default async function WorkspaceUploadPage() {
  // Derive the wizard's preview rows from the shared survey data so the sample
  // never drifts from the Student Wellbeing dashboard.
  const wellbeing = await getStudentWellbeing();
  const preview = wellbeing.flourishing.slice(0, 4).map((d) => ({
    measure: d.label,
    value: d.value,
    n: d.responseCount,
  }));

  return (
    <>
      <PageHeading
        title="Upload results"
        description="Walk through uploading a Human Flourishing survey results file."
      />
      <DemoNotice>
        This is a sample walkthrough — no real file is uploaded, parsed, or saved.
      </DemoNotice>
      <UploadWizard preview={preview} />
    </>
  );
}

import { useState } from "react";
import { Plus, Sparkles, Trash2 } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Dialog,
  Dropdown,
  DropdownDivider,
  DropdownItem,
  EmptyState,
  ErrorState,
  Input,
  LoadingState,
  Modal,
  Pagination,
  Progress,
  Select,
  SkeletonCard,
  Table,
  Tabs,
  Textarea,
  Tooltip,
} from "../components/ui";
import useToast from "../hooks/useToast";
import { colors } from "../styles/tokens";
import { DIFFICULTIES, PLATFORMS } from "../utils/constants";

const SWATCHES = [
  { name: "Background", value: colors.background },
  { name: "Card", value: colors.card },
  { name: "Coral 500", value: colors.coral[500] },
  { name: "Peach 400", value: colors.coral[400] },
  { name: "Light peach", value: colors.coral[200] },
  { name: "Ink", value: colors.ink.base },
  { name: "Muted", value: colors.ink.muted },
  { name: "Success", value: colors.success.base },
  { name: "Error", value: colors.error.base },
];

/** Living styleguide for the Student Buddy design system. */
export default function DesignSystemPage() {
  const toast = useToast();
  const [tab, setTab] = useState("buttons");
  const [modalOpen, setModalOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(2);

  return (
    <>
      <PageHeader
        title="Design system"
        description="Tokens, typography and every reusable component in one place."
        actions={
          <Button leftIcon={<Sparkles className="h-4 w-4" />} onClick={() => toast.success("Toast", "This is a success toast.")}>
            Trigger toast
          </Button>
        }
      />

      <div className="space-y-8">
        <Card>
          <CardHeader title="Color tokens" subtitle="Cream dominant, coral used for emphasis only." />
          <CardBody className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {SWATCHES.map((swatch) => (
              <div key={swatch.name}>
                <div
                  className="h-16 w-full rounded-2xl border border-line"
                  style={{ backgroundColor: swatch.value }}
                />
                <p className="mt-2 text-sm font-semibold text-ink">{swatch.name}</p>
                <p className="font-mono text-xs uppercase text-ink-muted">{swatch.value}</p>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Typography" subtitle="Plus Jakarta Sans for UI, JetBrains Mono for code." />
          <CardBody className="space-y-3">
            <p className="text-display font-extrabold">Solve. Revise. Master.</p>
            <p className="text-h1 font-extrabold">Heading 1</p>
            <p className="text-h2 font-bold">Heading 2</p>
            <p className="text-h3 font-bold">Heading 3</p>
            <p className="text-base text-ink-muted">
              Body copy sits at a comfortable weight with generous line height for long reading.
            </p>
            <p className="font-mono text-sm">const twoSum = (nums, target) =&gt; {"{}"};</p>
          </CardBody>
        </Card>

        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { value: "buttons", label: "Buttons" },
            { value: "forms", label: "Forms" },
            { value: "feedback", label: "Feedback" },
            { value: "data", label: "Data" },
          ]}
        />

        {tab === "buttons" && (
          <Card>
            <CardHeader title="Buttons, badges & avatars" />
            <CardBody className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>
                  Delete
                </Button>
                <Button loading>Loading</Button>
                <Button size="icon" aria-label="Add">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="coral">Arrays</Badge>
                <Badge variant="success" dot>
                  Easy
                </Badge>
                <Badge variant="warning" dot>
                  Medium
                </Badge>
                <Badge variant="error" dot>
                  Hard
                </Badge>
                <Badge variant="solid">AI</Badge>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Avatar size="sm" name="Ada Lovelace" />
                <Avatar name="Grace Hopper" />
                <Avatar size="lg" name="Alan Turing" />
                <Tooltip content="Tooltips appear on hover and focus">
                  <Button variant="outline">Hover me</Button>
                </Tooltip>
                <Dropdown trigger={<Button variant="outline">Open menu</Button>}>
                  <DropdownItem>Edit</DropdownItem>
                  <DropdownItem>Duplicate</DropdownItem>
                  <DropdownDivider />
                  <DropdownItem danger>Delete</DropdownItem>
                </Dropdown>
              </div>
            </CardBody>
          </Card>
        )}

        {tab === "forms" && (
          <Card>
            <CardHeader title="Form controls" />
            <CardBody className="grid gap-5 md:grid-cols-2">
              <Input label="Problem title" placeholder="Two Sum" />
              <Select label="Difficulty" options={DIFFICULTIES} placeholder="Select difficulty" defaultValue="" />
              <Select label="Platform" options={PLATFORMS} placeholder="Select platform" defaultValue="" />
              <Input label="With error" defaultValue="bad@" error="Enter a valid email address." />
              <Textarea
                containerClassName="md:col-span-2"
                label="Solution notes"
                mono
                placeholder="// approach, edge cases, complexity"
              />
            </CardBody>
          </Card>
        )}

        {tab === "feedback" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader title="Overlays" />
              <CardBody className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => setModalOpen(true)}>
                  Open modal
                </Button>
                <Button variant="outline" onClick={() => setDialogOpen(true)}>
                  Open dialog
                </Button>
                <Button variant="outline" onClick={() => toast.error("Failed", "Could not reach the API.")}>
                  Error toast
                </Button>
              </CardBody>
            </Card>

            <Card>
              <CardHeader title="Progress & skeleton" />
              <CardBody className="space-y-5">
                <Progress value={64} label="Weekly goal" showValue />
                <Progress value={30} tone="peach" size="sm" />
                <SkeletonCard />
              </CardBody>
            </Card>

            <EmptyState
              title="No problems yet"
              description="Log your first problem to start tracking progress."
              action={<Button leftIcon={<Plus className="h-4 w-4" />}>Add problem</Button>}
            />
            <ErrorState onRetry={() => toast.info("Retrying…")} />
            <Card className="lg:col-span-2">
              <LoadingState />
            </Card>
          </div>
        )}

        {tab === "data" && (
          <Card padding="none" className="overflow-hidden">
            <div className="p-5 sm:p-6">
              <CardHeader title="Table & pagination" subtitle="Stacks into cards below the md breakpoint." />
            </div>
            <div className="px-5 pb-5 sm:px-6 sm:pb-6">
              <Table
                columns={[
                  { key: "title", header: "Problem" },
                  {
                    key: "difficulty",
                    header: "Difficulty",
                    render: (row) => <Badge variant="success">{row.difficulty}</Badge>,
                  },
                  { key: "platform", header: "Platform" },
                  { key: "topic", header: "Topic", align: "right" },
                ]}
                data={[
                  { id: "sample-1", title: "Sample row A", difficulty: "Easy", platform: "LeetCode", topic: "Arrays" },
                  { id: "sample-2", title: "Sample row B", difficulty: "Easy", platform: "LeetCode", topic: "Hashing" },
                ]}
              />
              <Pagination
                className="mt-5"
                page={page}
                totalPages={8}
                onChange={setPage}
                summary="Showing 11–20 of 78"
              />
            </div>
          </Card>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add a problem"
        description="Modals lock scroll and close on overlay click or Escape."
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setModalOpen(false)}>Save</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input label="Title" placeholder="Longest Substring Without Repeating Characters" />
          <Select label="Difficulty" options={DIFFICULTIES} placeholder="Select difficulty" defaultValue="" />
        </div>
      </Modal>

      <Dialog
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={() => setDialogOpen(false)}
        tone="danger"
        title="Delete this problem?"
        message="This action cannot be undone. Your notes and revision history will be removed."
        confirmLabel="Delete"
      />
    </>
  );
}

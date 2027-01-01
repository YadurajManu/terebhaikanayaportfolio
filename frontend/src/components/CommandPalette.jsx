import { useState } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  ArrowUpRight,
  AtSign,
  BookOpen,
  Briefcase,
  Cpu,
  FolderGit2,
  Github,
  Layers,
  Linkedin,
  Mail,
  Moon,
  Phone,
  Rocket,
  User,
} from "lucide-react";
import { toast } from "../lib/notify";
import { NOW_BUILDING, PROFILE, PROJECTS } from "../data/portfolio";
import { useTheme } from "../contexts/ThemeContext";
import { scrollToSection } from "../lib/scroll";

export default function CommandPalette({ open, setOpen, onOpenProject }) {
  const { toggle } = useTheme();

  const close = () => setOpen(false);

  const scrollTo = (id) => {
    if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
    scrollToSection(id);
    close();
  };

  const sections = [
    { id: "about", label: "about", icon: User },
    { id: "now-building", label: `now building — ${NOW_BUILDING.name}`, icon: Rocket },
    { id: "experience", label: "experience", icon: Briefcase },
    { id: "projects", label: "projects", icon: FolderGit2 },
    { id: "research", label: "research & publications", icon: BookOpen },
    { id: "stack", label: "tech stack", icon: Layers },
    { id: "contact", label: "contact", icon: AtSign },
  ];

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      data-testid="command-palette"
    >
      <CommandInput
        data-testid="command-palette-input"
        placeholder="type a command or search…"
      />
      <CommandList className="max-h-[420px]">
        <CommandEmpty>no matches. try `projects` or `email`.</CommandEmpty>

        <CommandGroup heading="navigate">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <CommandItem
                key={s.id}
                data-testid={`cmd-nav-${s.id}`}
                value={`navigate ${s.label} ${s.id}`}
                onSelect={() => scrollTo(s.id)}
              >
                <Icon /> <span>go to {s.label}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandGroup heading="projects">
          <CommandItem
            data-testid="cmd-project-now-building"
            value={`open project ${NOW_BUILDING.name} ${NOW_BUILDING.tag || ""} now building`}
            onSelect={() => {
              close();
              onOpenProject?.(NOW_BUILDING);
            }}
          >
            <Rocket />
            <span>open {NOW_BUILDING.name}</span>
            <span className="ml-auto font-mono text-[10px] text-zinc-500">
              now building
            </span>
          </CommandItem>
          {PROJECTS.filter((p) => p.id !== NOW_BUILDING.id).map((p) => (
            <CommandItem
              key={p.id}
              data-testid={`cmd-project-${p.id}`}
              value={`open project ${p.name} ${p.tag}`}
              onSelect={() => {
                close();
                onOpenProject?.(p);
              }}
            >
              <Cpu />
              <span>open {p.name}</span>
              <span className="ml-auto font-mono text-[10px] text-zinc-500">
                {p.tag}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandGroup heading="actions">
          <CommandItem
            data-testid="cmd-copy-email"
            value="copy email address"
            onSelect={async () => {
              await navigator.clipboard.writeText(PROFILE.email);
              toast.success("email copied", { description: PROFILE.email });
              close();
            }}
          >
            <Mail /> <span>copy email</span>
            <span className="ml-auto font-mono text-[10px] text-zinc-500">
              {PROFILE.email}
            </span>
          </CommandItem>
          <CommandItem
            data-testid="cmd-copy-phone"
            value="copy phone number"
            onSelect={async () => {
              await navigator.clipboard.writeText(PROFILE.phone);
              toast.success("phone copied", { description: PROFILE.phone });
              close();
            }}
          >
            <Phone /> <span>copy phone</span>
            <span className="ml-auto font-mono text-[10px] text-zinc-500">
              {PROFILE.phone}
            </span>
          </CommandItem>
          <CommandItem
            data-testid="cmd-open-github"
            value="open github profile"
            onSelect={() => {
              window.open(PROFILE.github, "_blank");
              close();
            }}
          >
            <Github /> <span>open github</span>
            <ArrowUpRight className="ml-auto" />
          </CommandItem>
          <CommandItem
            data-testid="cmd-open-linkedin"
            value="open linkedin profile"
            onSelect={() => {
              window.open(PROFILE.linkedin, "_blank");
              close();
            }}
          >
            <Linkedin /> <span>open linkedin</span>
            <ArrowUpRight className="ml-auto" />
          </CommandItem>
          <CommandItem
            data-testid="cmd-toggle-theme"
            value="toggle theme dark light"
            onSelect={() => {
              toggle();
              close();
            }}
          >
            <Moon /> <span>toggle theme</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

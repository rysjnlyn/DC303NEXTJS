export default function ProjectsLayout({
  children,
}: LayoutProps<"/projects/[slug]">) {
  return (
    <div>
      <p className="px-8 pt-4 text-sm font-medium text-gray-500">
        My Projects
      </p>
      {children}
    </div>
  );
}

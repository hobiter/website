export const caseName = (name: string) => {
  const names: Record<string, string> = { Bear: "悲观", Base: "基准", Bull: "乐观" };
  return names[name] ?? name;
};

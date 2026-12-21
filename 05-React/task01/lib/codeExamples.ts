export const transpilationExample = {
  typescript: `function dobrar(valor: number): number {
    return valor * 2;
}

dobrar(3);`,
  javascript: `function dobrar(valor) {
    return valor * 2;
}
dobrar(3);`,
} as const;

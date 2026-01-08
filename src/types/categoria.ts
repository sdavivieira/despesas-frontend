import { FinalidadeCategoria } from "../Enum/enums";
export interface Categoria {
  id: number;
  descricao: string;
  finalidadeCategoria: FinalidadeCategoria;
}
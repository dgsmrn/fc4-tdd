import { Request, Response } from "express";
import { PropertyService } from "../../application/services/property_service";

export class PropertyController {
  constructor(private readonly propertyService: PropertyService) {}

  async createProperty(req: Request, res: Response): Promise<Response> {
    try {
      const { name, description, maxGuests, basePricePerNight } = req.body;
      if (!basePricePerNight) {
        return res.status(400).json({ message: "O preço base por noite é obrigatório." });
      }
      if (maxGuests <= 0) {
        return res.status(400).json({ message: "A capacidade máxima deve ser maior que zero." });
      }
      if (!name) {
        return res.status(400).json({ message: "O nome da propriedade é obrigatório." });
      }
      const property = await this.propertyService.createProperty(name, description, maxGuests, basePricePerNight);
      return res.status(201).json({ message: "Propriedade criada com sucesso", property });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}

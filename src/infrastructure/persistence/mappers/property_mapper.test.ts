import { Property } from "../../../domain/entities/property";
import { PropertyEntity } from "../entities/property_entity";
import { PropertyMapper } from "./property_mapper";

describe("PropertyMapper", () => {
  const propertyEntity = {
    id: "1",
    name: "Casa na montanha",
    description: "Uma bela vista do por do sol",
    maxGuests: 8,
    basePricePerNight: 300,
  };

  it("deve converter PropertyEntity em Property corretamente", async () => {
    const entity = new PropertyEntity();
    entity.id = propertyEntity.id;
    entity.name = propertyEntity.name;
    entity.description = propertyEntity.description;
    entity.maxGuests = propertyEntity.maxGuests;
    entity.basePricePerNight = propertyEntity.basePricePerNight;

    const property = PropertyMapper.toDomain(entity);

    expect(property.getId()).toBe(propertyEntity.id);
    expect(property.getName()).toBe(propertyEntity.name);
    expect(property.getDescription()).toBe(propertyEntity.description);
    expect(property.getMaxGuests()).toBe(propertyEntity.maxGuests);
    expect(property.getBasePricePerNight()).toBe(propertyEntity.basePricePerNight);
  });

  it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity (ID)", async () => {
    const entity = new PropertyEntity();
    entity.id = "";
    entity.name = "";
    entity.description = "";
    entity.maxGuests = 0;
    entity.basePricePerNight = 0;

    expect(() => PropertyMapper.toDomain(entity)).toThrow("O ID é obrigatório");
  });

  it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity (NAME)", async () => {
    const entity = new PropertyEntity();
    entity.id = propertyEntity.id;
    entity.name = "";
    entity.description = "";
    entity.maxGuests = 0;
    entity.basePricePerNight = 0;

    expect(() => PropertyMapper.toDomain(entity)).toThrow("O nome é obrigatório");
  });

  it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity (DESCRIPTION)", async () => {
    const entity = new PropertyEntity();
    entity.id = propertyEntity.id;
    entity.name = propertyEntity.name;
    entity.description = "";
    entity.maxGuests = 0;
    entity.basePricePerNight = 0;

    expect(() => PropertyMapper.toDomain(entity)).toThrow("A descrição é obrigatória");
  });

  it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity (MAX GUESTS)", async () => {
    const entity = new PropertyEntity();
    entity.id = propertyEntity.id;
    entity.name = propertyEntity.name;
    entity.description = propertyEntity.description;
    entity.maxGuests = 0;
    entity.basePricePerNight = 0;

    expect(() => PropertyMapper.toDomain(entity)).toThrow("O número máximo de hóspedes deve ser maior que zero");
  });

  it("deve lançar erro de validação ao faltar campos obrigatórios no PropertyEntity (BASE PRICE PER NIGHT)", async () => {
    const entity = new PropertyEntity();
    entity.id = propertyEntity.id;
    entity.name = propertyEntity.name;
    entity.description = propertyEntity.description;
    entity.maxGuests = propertyEntity.maxGuests;
    entity.basePricePerNight = 0;

    expect(() => PropertyMapper.toDomain(entity)).toThrow("O preço por noite deve ser maior que zero");
  });

  it("deve converter Property para PropertyEntity corretamente", async () => {
    const property = new Property(propertyEntity.id, propertyEntity.name, propertyEntity.description, propertyEntity.maxGuests, propertyEntity.basePricePerNight);
    const entity = PropertyMapper.toPersistence(property);

    expect(entity).toBeInstanceOf(PropertyEntity);
    expect(entity.id).toBe(property.getId());
    expect(entity.name).toBe(property.getName());
    expect(entity.description).toBe(property.getDescription());
    expect(entity.maxGuests).toBe(property.getMaxGuests());
    expect(entity.basePricePerNight).toBe(property.getBasePricePerNight());
  });
});

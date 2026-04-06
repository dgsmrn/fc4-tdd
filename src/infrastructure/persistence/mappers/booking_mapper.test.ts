import { Booking } from "../../../domain/entities/booking";
import { Property } from "../../../domain/entities/property";
import { User } from "../../../domain/entities/user";
import { DateRange } from "../../../domain/value_objects/date_range";
import { BookingEntity } from "../entities/booking_entity";
import { PropertyEntity } from "../entities/property_entity";
import { UserEntity } from "../entities/user_entity";
import { BookingMapper } from "./booking_mapper";

const mockProperty = () => {
  const property = new Property("1", "Casa na montanha", "Uma bela vista do por do sol", 8, 300);
  property.isAvailable = jest.fn().mockReturnValue(true);
  property.calculateTotalPrice = jest.fn().mockReturnValue(300);
  property.addBooking = jest.fn();
  return property;
};

const mockUser = () => new User("1", "João Silva");

describe("BookingMapper", () => {
  const property = mockProperty();
  const user = mockUser();
  const startDate = new Date("2026-04-01");
  const endDate = new Date("2026-04-05");

  it("deve converter BookingEntity em Booking corretamente", async () => {
    const entity = new BookingEntity();
    entity.id = "1";
    entity.property = { id: "1", name: "Casa da montanha", description: "Uma bela vista do nascer do sol", maxGuests: 8, basePricePerNight: 300 } as PropertyEntity;
    entity.guest = { id: "1", name: "João Silva" } as UserEntity;
    entity.startDate = startDate;
    entity.endDate = endDate;
    entity.guestCount = 2;
    entity.totalPrice = 300;
    entity.status = "CONFIRMED";
    const booking = BookingMapper.toDomain(entity, property);
    expect(booking).toBeInstanceOf(Booking);
    expect(booking.getId()).toBe(entity.id);
    expect(booking.getProperty()).toBeInstanceOf(Property);
    expect(booking.getUser()).toBeInstanceOf(User);
    expect(booking.getDateRange().getStartDate()).toBe(entity.startDate);
    expect(booking.getDateRange().getEndDate()).toBe(entity.endDate);
    expect(booking.getGuestCount()).toBe(entity.guestCount);
    expect(booking.getTotalPrice()).toBe(entity.totalPrice);
    expect(booking.getStatus()).toBe(entity.status);
  });

  it("deve lançar erro de validação ao faltar campos obrigatórios no BookingEntity", async () => {
    const entity = new BookingEntity();
    entity.id = "1";
    entity.property = { id: "1", name: "Casa da montanha", description: "Uma bela vista do nascer do sol", maxGuests: 8, basePricePerNight: 300 } as PropertyEntity;
    entity.guest = { id: "1", name: "João Silva" } as UserEntity;
    entity.startDate = startDate;
    entity.endDate = endDate;
    entity.guestCount = 0;
    entity.totalPrice = 300;
    entity.status = "CONFIRMED";
    expect(() => BookingMapper.toDomain(entity, property)).toThrow("O número de hóspedes deve ser maior que zero.");
  });

  it("deve converter Booking para BookingEntity corretamente", async () => {
    const dateRange = new DateRange(startDate, endDate);
    const booking = new Booking("1", property, user, dateRange, 2);
    const entity = BookingMapper.toPersistence(booking);

    expect(entity).toBeInstanceOf(BookingEntity);
    expect(entity.id).toBe(booking.getId());
    expect(entity.startDate).toBe(startDate);
    expect(entity.endDate).toBe(endDate);
    expect(entity.guestCount).toBe(booking.getGuestCount());
    expect(entity.totalPrice).toBe(booking.getTotalPrice());
    expect(entity.status).toBe(booking.getStatus());
  });
});

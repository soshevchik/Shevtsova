import { v4 as uuidv4 } from "uuid";
import { CreateShiftDto, UpdateShiftDto } from "../dtos/shift.dto";
import { Shift } from "../models/shift.model";
import { shifts } from "../repositories/shift.repository";

export class ShiftService {
  getAll(): Shift[] {
    return shifts;
  }

  getById(id: string): Shift | undefined {
    return shifts.find(shift => shift.id === id);
  }

  create(dto: CreateShiftDto): Shift {
    const newShift: Shift = {
      id: uuidv4(),
      ...dto
    };

    shifts.push(newShift);
    return newShift;
  }

  update(id: string, dto: UpdateShiftDto): Shift | null {
    const shift = shifts.find(shift => shift.id === id);

    if (!shift) {
      return null;
    }

    Object.assign(shift, dto);
    return shift;
  }

  delete(id: string): boolean {
    const index = shifts.findIndex(shift => shift.id === id);

    if (index === -1) {
      return false;
    }

    shifts.splice(index, 1);
    return true;
  }
}
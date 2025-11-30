import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddForfaitElectriciteComponent } from './add-forfait-electricite.component';

describe('AddForfaitElectriciteComponent', () => {
  let component: AddForfaitElectriciteComponent;
  let fixture: ComponentFixture<AddForfaitElectriciteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddForfaitElectriciteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddForfaitElectriciteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

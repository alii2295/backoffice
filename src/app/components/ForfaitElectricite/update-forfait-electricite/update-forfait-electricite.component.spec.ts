import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateForfaitElectriciteComponent } from './update-forfait-electricite.component';

describe('UpdateForfaitElectriciteComponent', () => {
  let component: UpdateForfaitElectriciteComponent;
  let fixture: ComponentFixture<UpdateForfaitElectriciteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateForfaitElectriciteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateForfaitElectriciteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

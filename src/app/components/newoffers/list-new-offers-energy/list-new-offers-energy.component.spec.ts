import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListNewOffersEnergyComponent } from './list-new-offers-energy.component';

describe('ListNewOffersEnergyComponent', () => {
  let component: ListNewOffersEnergyComponent;
  let fixture: ComponentFixture<ListNewOffersEnergyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListNewOffersEnergyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListNewOffersEnergyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

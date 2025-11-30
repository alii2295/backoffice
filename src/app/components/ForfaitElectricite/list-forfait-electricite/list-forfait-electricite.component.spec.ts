import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListForfaitElectriciteComponent } from './list-forfait-electricite.component';

describe('ListForfaitElectriciteComponent', () => {
  let component: ListForfaitElectriciteComponent;
  let fixture: ComponentFixture<ListForfaitElectriciteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListForfaitElectriciteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListForfaitElectriciteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

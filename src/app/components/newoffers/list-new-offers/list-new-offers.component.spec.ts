import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListNewOffersComponent } from './list-new-offers.component';

describe('ListNewOffersComponent', () => {
  let component: ListNewOffersComponent;
  let fixture: ComponentFixture<ListNewOffersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListNewOffersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListNewOffersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

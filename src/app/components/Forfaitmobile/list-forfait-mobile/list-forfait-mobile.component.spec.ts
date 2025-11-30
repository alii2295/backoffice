import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListForfaitMobileComponent } from './list-forfait-mobile.component';

describe('ListForfaitMobileComponent', () => {
  let component: ListForfaitMobileComponent;
  let fixture: ComponentFixture<ListForfaitMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListForfaitMobileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListForfaitMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

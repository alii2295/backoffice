import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddForfaitMobileComponent } from './add-forfait-mobile.component';

describe('AddForfaitMobileComponent', () => {
  let component: AddForfaitMobileComponent;
  let fixture: ComponentFixture<AddForfaitMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddForfaitMobileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddForfaitMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

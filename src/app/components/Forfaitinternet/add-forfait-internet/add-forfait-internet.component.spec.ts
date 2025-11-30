import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddForfaitInternetComponent } from './add-forfait-internet.component';

describe('AddForfaitInternetComponent', () => {
  let component: AddForfaitInternetComponent;
  let fixture: ComponentFixture<AddForfaitInternetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddForfaitInternetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddForfaitInternetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
